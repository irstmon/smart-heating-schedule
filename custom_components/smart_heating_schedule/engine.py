"""The scheduler: decides when to send which temperature to which room."""

from __future__ import annotations

import asyncio
from copy import deepcopy
from datetime import datetime, timedelta
from enum import StrEnum
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import (
    CALLBACK_TYPE,
    Context,
    Event,
    EventStateChangedData,
    HomeAssistant,
    State,
    callback,
)
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import entity_registry as er, issue_registry as ir
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import (
    async_call_later,
    async_track_point_in_time,
    async_track_state_change_event,
)
from homeassistant.helpers.start import async_at_started
from homeassistant.util import dt as dt_util
import voluptuous as vol

from .climate_control import async_apply_temperature, follows_temperature
from .const import (
    CONF_PRESENCE_ENTITY,
    CONF_PRESENCE_ON_STATE,
    CONF_RESET_PRESET,
    CONF_VACATION_ENTITY,
    CONF_VACATION_FORCED_HOME,
    CONF_VACATION_ON_STATE,
    CONF_VACATION_OVER_AWAY,
    DEFAULT_PRESENCE_ENTITY,
    DOMAIN,
    EVENT_BLOCK_STARTED,
    MANUAL_HOLD,
    MANUAL_NEXT_BLOCK,
    MANUAL_TIMER,
    PRESENCE_AUTO,
    PRESENCE_DEBOUNCE,
    PROFILE_AWAY,
    PROFILE_HOME,
    PROFILE_VACATION,
    ROOM_PRESENCE_HOUSE,
    SIGNAL_ROOM_ADDED,
    SIGNAL_ROOM_REMOVED,
    SIGNAL_UPDATED,
    VACATION_AUTO,
    VACATION_ON,
    VACATION_ON_VACATION,
    VACATION_ON_WORKDAY,
)
from .models import RoomSchedule, WeekSchedule, default_room
from .presence import is_home, is_vacation
from .resolver import Segment, segment_at
from .store import ScheduleStore

_LOGGER = logging.getLogger(__name__)

RETRY_DELAY = 300

# Marks a keyword argument that was not passed, where None means "remove".
UNSET: Any = object()


class Reason(StrEnum):
    """Why a room is being evaluated."""

    STARTUP = "startup"
    TRANSITION = "transition"
    PRESENCE = "presence"
    EDIT = "edit"
    RETRY = "retry"
    FORCE = "force"


class ScheduleEngine:
    """Applies room schedules to climate entities.

    Commands are only sent when the target changes (a block boundary, a
    presence change or an edit), so manual changes on a thermostat are kept
    until the next block and cloud APIs are not called needlessly. Rooms can
    also keep a manual change for a while or until the schedule is restored.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: ScheduleStore) -> None:
        """Initialize the engine."""
        self.hass = hass
        self.entry = entry
        self.store = store
        self.presence_entity: str = entry.options.get(CONF_PRESENCE_ENTITY, DEFAULT_PRESENCE_ENTITY)
        self.presence_on_state: str = entry.options.get(CONF_PRESENCE_ON_STATE, PROFILE_HOME)
        self.reset_preset: bool = entry.options.get(CONF_RESET_PRESET, False)
        self.vacation_entity: str | None = entry.options.get(CONF_VACATION_ENTITY) or None
        self.vacation_on_state: str = entry.options.get(
            CONF_VACATION_ON_STATE, VACATION_ON_VACATION
        )
        self.vacation_forced_home: bool = entry.options.get(CONF_VACATION_FORCED_HOME, True)
        # Like Tado's holiday mode: vacation applies whether anyone is home or not.
        self.vacation_over_away: bool = entry.options.get(CONF_VACATION_OVER_AWAY, False)
        # The house's home or away, from presence alone.
        self.presence_profile: str = PROFILE_HOME
        # The house's profile: presence_profile, or vacation on a vacation day
        # (at home, unless vacation takes priority over away). Rooms can have
        # their own, see ``profiles``.
        self.profile: str = PROFILE_HOME
        self.profiles: dict[str, str] = {}
        self.segments: dict[str, Segment] = {}
        self.pending: set[str] = set()
        self._sent_at: dict[str, datetime] = {}
        self.errors: dict[str, str] = {}
        self._started = False
        self._timers: dict[str, CALLBACK_TYPE] = {}
        self._retries: dict[str, CALLBACK_TYPE] = {}
        self._manual_timers: dict[str, CALLBACK_TYPE] = {}
        self._locks: dict[str, asyncio.Lock] = {}
        self._unsubs: list[CALLBACK_TYPE] = []
        self._climate_unsub: CALLBACK_TYPE | None = None
        self._presence_unsub: CALLBACK_TYPE | None = None
        self._presence_debounce: CALLBACK_TYPE | None = None

    # ------------------------------------------------------------------
    # Lifecycle

    async def async_start(self) -> None:
        """Start tracking presence and schedule the rooms."""
        self._update_house_profile()
        self.profiles = {
            entity_id: self._room_profile(room) for entity_id, room in self.store.rooms.items()
        }
        self._track_presence_entities()
        self._unsubs.append(
            self.hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, self._registry_updated)
        )
        self._track_climate_entities()
        for entity_id in self.store.rooms:
            self._update_segment(entity_id, dt_util.now())
        self._unsubs.append(async_at_started(self.hass, self._async_at_started))

    async def _async_at_started(self, _hass: HomeAssistant) -> None:
        self._started = True
        self._check_missing_entities()
        # Timers of manual changes; one that ran out while stopped ends now.
        for entity_id in list(self.store.manual):
            self._schedule_manual_end(entity_id)
        await asyncio.gather(
            *(
                self.async_evaluate(entity_id, Reason.STARTUP)
                for entity_id in list(self.store.rooms)
            )
        )

    async def async_stop(self) -> None:
        """Cancel all timers and listeners."""
        for unsub in (
            *self._unsubs,
            *self._timers.values(),
            *self._retries.values(),
            *self._manual_timers.values(),
        ):
            unsub()
        self._unsubs.clear()
        self._timers.clear()
        self._retries.clear()
        self._manual_timers.clear()
        if self._climate_unsub:
            self._climate_unsub()
            self._climate_unsub = None
        if self._presence_unsub:
            self._presence_unsub()
            self._presence_unsub = None
        if self._presence_debounce:
            self._presence_debounce()
            self._presence_debounce = None

    # ------------------------------------------------------------------
    # Presence

    @property
    def presence_mode(self) -> str:
        """Return the presence mode: auto, home or away."""
        return self.store.presence_mode

    @property
    def detected_home(self) -> bool | None:
        """Return what the house's presence entity says, None if unknown."""
        return self._detect_home(self.presence_entity)

    def _detect_home(self, entity_id: str) -> bool | None:
        return is_home(
            self.hass.states.get(entity_id),
            on_means_home=self.presence_on_state != PROFILE_AWAY,
        )

    @property
    def vacation_mode(self) -> str:
        """Return the vacation mode: auto, on or off."""
        return self.store.vacation_mode

    @property
    def detected_vacation(self) -> bool | None:
        """Return what the vacation entity says, None if unknown or not set up."""
        if not self.vacation_entity:
            return None
        return is_vacation(
            self.hass.states.get(self.vacation_entity),
            on_means_vacation=self.vacation_on_state != VACATION_ON_WORKDAY,
        )

    @property
    def vacation_active(self) -> bool:
        """Return whether today is a vacation day.

        Unknown counts as no vacation: the normal schedule heats rather earlier.
        """
        if self.store.vacation_mode != VACATION_AUTO:
            return self.store.vacation_mode == VACATION_ON
        return self.detected_vacation is True

    def _update_house_profile(self) -> None:
        self.presence_profile = self._compute_profile()
        self.profile = (
            PROFILE_VACATION
            if self.vacation_active
            and (self.vacation_over_away or self.presence_profile == PROFILE_HOME)
            else self.presence_profile
        )

    def _compute_profile(self) -> str:
        """Return the house's home or away."""
        if self.store.presence_mode != PRESENCE_AUTO:
            return self.store.presence_mode
        # Unknown presence is treated as home: better warm than cold.
        return PROFILE_AWAY if self.detected_home is False else PROFILE_HOME

    def _room_profile(self, room: RoomSchedule) -> str:
        """Return a room's profile.

        A room set to home or away gets that. Otherwise the house's manual
        Home/Away applies, and on Auto the room follows its own presence
        entity if it has one, else the house's.

        On a vacation day, home becomes vacation for rooms with a vacation
        schedule (for rooms set to home only if ``vacation_forced_home``).
        With ``vacation_over_away`` vacation wins over everything instead:
        rooms with a vacation schedule use it, the others their away schedule.
        """
        if self.vacation_over_away and self.vacation_active:
            return PROFILE_VACATION if room.vacation is not None else PROFILE_AWAY
        forced = self.store.room_presence.get(room.entity_id)
        if forced:
            profile = forced
        elif self.store.presence_mode != PRESENCE_AUTO or not room.presence_entity:
            profile = self.presence_profile
        else:
            profile = (
                PROFILE_AWAY if self._detect_home(room.presence_entity) is False else PROFILE_HOME
            )
        if (
            profile == PROFILE_HOME
            and room.vacation is not None
            and self.vacation_active
            and (not forced or self.vacation_forced_home)
        ):
            return PROFILE_VACATION
        return profile

    def room_presence(self, entity_id: str) -> str:
        """Return a room's presence mode: house, home or away."""
        return self.store.room_presence.get(entity_id, ROOM_PRESENCE_HOUSE)

    def _track_presence_entities(self) -> None:
        """Listen to the presence entities of the house and rooms, and the vacation entity."""
        if self._presence_unsub:
            self._presence_unsub()
        entities = {self.presence_entity} | {
            room.presence_entity for room in self.store.rooms.values() if room.presence_entity
        }
        if self.vacation_entity:
            entities.add(self.vacation_entity)
        self._presence_unsub = async_track_state_change_event(
            self.hass, sorted(entities), self._presence_changed
        )

    @callback
    def _presence_changed(self, _event: Event[EventStateChangedData]) -> None:
        if self._presence_debounce:
            self._presence_debounce()
        self._presence_debounce = async_call_later(
            self.hass, PRESENCE_DEBOUNCE, self._presence_settled
        )

    @callback
    def _presence_settled(self, _now: datetime) -> None:
        self._presence_debounce = None
        self._async_update_profile()

    @callback
    def _async_update_profile(self) -> None:
        """Recalculate the house's and rooms' profiles; apply the rooms that changed."""
        self._update_house_profile()
        for entity_id, room in list(self.store.rooms.items()):
            profile = self._room_profile(room)
            if profile != self.profiles.get(entity_id):
                _LOGGER.debug("Switching %s to the %s schedule", entity_id, profile)
                self.profiles[entity_id] = profile
                self.hass.async_create_task(self.async_evaluate(entity_id, Reason.PRESENCE))
        self._notify()

    async def async_set_presence_mode(self, mode: str) -> None:
        """Set the presence mode (auto follows the presence entity)."""
        self.store.presence_mode = mode
        self.store.async_schedule_runtime_save()
        self._async_update_profile()

    async def async_set_vacation_mode(self, mode: str) -> None:
        """Set the vacation mode (auto follows the vacation entity)."""
        self.store.vacation_mode = mode
        self.store.async_schedule_runtime_save()
        self._async_update_profile()

    async def async_set_room_presence(self, entity_id: str, mode: str) -> None:
        """Make a room follow the house, or use its home or away schedule."""
        self._require_room(entity_id)
        if mode == ROOM_PRESENCE_HOUSE:
            self.store.room_presence.pop(entity_id, None)
        else:
            self.store.room_presence[entity_id] = mode
        self.store.async_schedule_runtime_save()
        self._async_update_profile()

    def _profile_of(self, room: RoomSchedule) -> str:
        if (profile := self.profiles.get(room.entity_id)) is None:
            profile = self.profiles[room.entity_id] = self._room_profile(room)
        return profile

    # ------------------------------------------------------------------
    # Evaluating and applying

    async def async_evaluate(self, entity_id: str, reason: Reason) -> None:
        """Work out the current segment of a room and apply it when needed."""
        lock = self._locks.setdefault(entity_id, asyncio.Lock())
        async with lock:
            room = self.store.rooms.get(entity_id)
            if room is None:
                return
            segment = self._update_segment(entity_id, dt_util.now())
            if segment is not None and self._started:
                await self._async_apply(room, segment, reason)
                if reason in (Reason.TRANSITION, Reason.PRESENCE):
                    self._fire_block_started(entity_id, reason)
            self._update_overridden(entity_id)
            self._notify()

    @callback
    def _fire_block_started(self, entity_id: str, reason: Reason) -> None:
        """Tell automations that a room switched to another block."""
        status = self.room_status(entity_id)
        self.hass.bus.async_fire(
            EVENT_BLOCK_STARTED,
            {
                "entity_id": entity_id,
                "reason": str(reason),
                "profile": status["profile"],
                "temperature": status["temperature"],
                "heating_off": status["temperature"] is None,
                "block_start": status["start"],
                "block_end": status["end"],
                "next_temperature": status["next_temperature"],
                "overridden": status["overridden"],
            },
        )

    def _update_segment(self, entity_id: str, now: datetime) -> Segment | None:
        """Recalculate the current segment and (re)schedule the next transition."""
        if timer := self._timers.pop(entity_id, None):
            timer()
        room = self.store.rooms.get(entity_id)
        if room is None or not room.enabled:
            self.segments.pop(entity_id, None)
            return None
        segment = segment_at(room.week(self._profile_of(room)), now)
        self.segments[entity_id] = segment
        if segment.end is not None:
            self._timers[entity_id] = async_track_point_in_time(
                self.hass, self._transition_job(entity_id), segment.end
            )
        return segment

    def _transition_job(self, entity_id: str) -> Any:
        @callback
        def _transition(_now: datetime) -> None:
            self._timers.pop(entity_id, None)
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.TRANSITION))

        return _transition

    def _target(self, room: RoomSchedule, segment: Segment) -> dict[str, Any]:
        """Return what a room should be set to, as stored in ``last_applied``."""
        profile = self._profile_of(room)
        return {
            "key": f"{profile}|{segment.key}",
            "profile": profile,
            "temperature": segment.temperature,
        }

    async def _async_apply(self, room: RoomSchedule, segment: Segment, reason: Reason) -> None:
        entity_id = room.entity_id
        target = self._target(room, segment)
        last = self.store.last_applied.get(entity_id)
        # A room still waiting for its thermostat always gets the current block.
        if reason is not Reason.FORCE and last and entity_id not in self.pending:
            if last["key"] == target["key"]:
                return
            if self._is_held(entity_id):
                # A manual change that lasts for a while or until restored:
                # blocks, presence and edits wait until it ends.
                return
            if (
                reason is Reason.EDIT
                and last["profile"] == target["profile"]
                and last["temperature"] == target["temperature"]
            ):
                # The current block was moved but still wants the same
                # temperature: keep any manual change on the thermostat.
                self._remember(entity_id, target)
                return

        # The schedule takes over again.
        self._end_manual(entity_id)
        if retry := self._retries.pop(entity_id, None):
            retry()
        state = self.hass.states.get(entity_id)
        if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            _LOGGER.debug("%s is unavailable, applying when it is back", entity_id)
            self.pending.add(entity_id)
            return

        try:
            if await async_apply_temperature(
                self.hass,
                state,
                segment.temperature,
                self.store.unit,
                Context(),
                reset_preset=self.reset_preset,
            ):
                self._sent_at[entity_id] = dt_util.utcnow()
        except (HomeAssistantError, vol.Invalid, ValueError) as err:
            _LOGGER.warning("Could not apply schedule to %s: %s", entity_id, err)
            self.errors[entity_id] = str(err)
            self.pending.add(entity_id)
            self._retries[entity_id] = async_call_later(
                self.hass, RETRY_DELAY, self._retry_job(entity_id)
            )
            return

        self.pending.discard(entity_id)
        self.errors.pop(entity_id, None)
        self._remember(entity_id, target)

    def _retry_job(self, entity_id: str) -> Any:
        @callback
        def _retry(_now: datetime) -> None:
            self._retries.pop(entity_id, None)
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.RETRY))

        return _retry

    def _remember(self, entity_id: str, target: dict[str, Any]) -> None:
        self.store.last_applied[entity_id] = target
        self.store.async_schedule_runtime_save()

    # ------------------------------------------------------------------
    # Climate entity tracking

    def _track_climate_entities(self) -> None:
        if self._climate_unsub:
            self._climate_unsub()
            self._climate_unsub = None
        if self.store.rooms:
            self._climate_unsub = async_track_state_change_event(
                self.hass, list(self.store.rooms), self._climate_changed
            )

    @callback
    def _climate_changed(self, event: Event[EventStateChangedData]) -> None:
        entity_id = event.data["entity_id"]
        new_state = event.data["new_state"]
        if (
            entity_id in self.pending
            and new_state is not None
            and new_state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
        ):
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.RETRY))
        elif self._update_overridden(entity_id, event.data["old_state"]):
            self._notify()

    def _update_overridden(self, entity_id: str, old_state: State | None = None) -> bool:
        """Start or end a manual change from the thermostat's state.

        ``old_state`` is the state before a change the thermostat reported.
        Returns whether anything the panel shows changed.
        """
        room = self.store.rooms.get(entity_id)
        was_manual = entity_id in self.store.manual
        if room is None or not room.enabled:
            self._end_manual(entity_id)
            return was_manual
        segment = self.segments.get(entity_id)
        last = self.store.last_applied.get(entity_id)
        state = self.hass.states.get(entity_id)
        sent_at = self._sent_at.get(entity_id)
        if (
            not self._started
            or segment is None
            or entity_id in self.pending
            or last is None
            or state is None
            or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN)
            # Cloud thermostats can report the new setpoint a while after the
            # command: only a state reported since then counts as a change.
            or (sent_at is not None and state.last_updated < sent_at)
        ):
            return False

        target = self._target(room, segment)
        follows = self._follows(state, segment)
        if not was_manual:
            # Only a change from the block that was sent last is a manual
            # change; otherwise that block is still being applied.
            if last["key"] == target["key"] and not follows:
                self._start_manual(entity_id)
                return True
            return False

        current = last["key"] == target["key"]
        # Set back to the block by hand. When blocks were skipped while the
        # manual change held, only setting the thermostat to the current
        # block ends it, not a block that wants the temperature it was set to.
        if follows and (
            current or (old_state is not None and not self._follows(old_state, segment))
        ):
            self._end_manual(entity_id)
            if not current:
                self._remember(entity_id, target)
            return True
        if (
            room.manual_change == MANUAL_TIMER
            and old_state is not None
            # Coming back after being unavailable is not a change by hand.
            and old_state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
            and _setpoint(old_state) != _setpoint(state)
        ):
            # Changed again by hand: the timer starts over.
            self._start_manual(entity_id)
            return True
        return False

    def _follows(self, state: State, segment: Segment) -> bool:
        if state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            return False
        return follows_temperature(state, segment.temperature, self.store.unit, self.reset_preset)

    # ------------------------------------------------------------------
    # Manual changes

    def _is_held(self, entity_id: str) -> bool:
        """Return whether a manual change keeps the schedule from applying blocks."""
        room = self.store.rooms.get(entity_id)
        return (
            room is not None
            and entity_id in self.store.manual
            and room.manual_change in (MANUAL_TIMER, MANUAL_HOLD)
        )

    def _start_manual(self, entity_id: str) -> None:
        _LOGGER.debug("%s was changed by hand", entity_id)
        self.store.manual[entity_id] = {"since": dt_util.utcnow().isoformat(), "until": None}
        self._schedule_manual_end(entity_id)

    def _end_manual(self, entity_id: str) -> None:
        if unsub := self._manual_timers.pop(entity_id, None):
            unsub()
        if self.store.manual.pop(entity_id, None) is not None:
            self.store.async_schedule_runtime_save()

    def _schedule_manual_end(self, entity_id: str) -> None:
        """(Re)calculate when a manual change ends and set a timer for it."""
        if unsub := self._manual_timers.pop(entity_id, None):
            unsub()
        room = self.store.rooms.get(entity_id)
        manual = self.store.manual.get(entity_id)
        if room is None or manual is None:
            return
        manual["until"] = None
        since = dt_util.parse_datetime(manual["since"])
        if room.manual_change == MANUAL_TIMER and since is not None:
            until = since + timedelta(minutes=room.manual_duration)
            manual["until"] = until.isoformat()
            self._manual_timers[entity_id] = async_track_point_in_time(
                self.hass, self._manual_end_job(entity_id), until
            )
        self.store.async_schedule_runtime_save()

    def _manual_end_job(self, entity_id: str) -> Any:
        @callback
        def _manual_ended(_now: datetime) -> None:
            self._manual_timers.pop(entity_id, None)
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.FORCE))

        return _manual_ended

    # ------------------------------------------------------------------
    # Room management (used by the panel and services)

    def _require_room(self, entity_id: str) -> RoomSchedule:
        if (room := self.store.rooms.get(entity_id)) is None:
            raise RoomNotFoundError(entity_id)
        return room

    async def async_add_room(self, entity_id: str) -> RoomSchedule:
        """Start scheduling a climate entity with the default schedule."""
        if entity_id in self.store.rooms:
            return self.store.rooms[entity_id]
        room = default_room(entity_id, self.store.unit)
        self._set_room(room)
        await self.async_evaluate(entity_id, Reason.EDIT)
        return room

    async def async_remove_room(self, entity_id: str) -> None:
        """Stop scheduling a climate entity and forget its schedule."""
        self._require_room(entity_id)
        del self.store.rooms[entity_id]
        for timers in (self._timers, self._retries):
            if unsub := timers.pop(entity_id, None):
                unsub()
        self._end_manual(entity_id)
        self.segments.pop(entity_id, None)
        self.profiles.pop(entity_id, None)
        self.store.last_applied.pop(entity_id, None)
        self.store.room_presence.pop(entity_id, None)
        self.pending.discard(entity_id)
        self._sent_at.pop(entity_id, None)
        self.errors.pop(entity_id, None)
        self.store.async_schedule_save()
        self.store.async_schedule_runtime_save()
        self._track_climate_entities()
        self._track_presence_entities()
        ir.async_delete_issue(self.hass, DOMAIN, f"entity_missing_{entity_id}")
        async_dispatcher_send(self.hass, SIGNAL_ROOM_REMOVED.format(entity_id))
        self._notify()

    async def async_update_room(
        self,
        entity_id: str,
        *,
        enabled: bool | None = None,
        home: WeekSchedule | None = None,
        away: WeekSchedule | None = None,
        vacation: WeekSchedule | None = UNSET,
        settings: dict[str, Any] | None = None,
    ) -> RoomSchedule:
        """Change a room's schedule, enabled flag and/or settings.

        ``vacation`` None removes the vacation schedule. ``settings`` is
        validated with ``ROOM_SETTINGS_SCHEMA``.
        """
        room = self._require_room(entity_id)
        was_enabled = room.enabled
        old_settings = room.settings_dict()
        if enabled is not None:
            room.enabled = enabled
        if home is not None:
            room.home = home
        if away is not None:
            room.away = away
        if vacation is not UNSET:
            room.vacation = vacation
            # A vacation schedule was added or removed: on a vacation day the
            # room switches between home and vacation, applied below.
            self.profiles[entity_id] = self._room_profile(room)
        for key, value in (settings or {}).items():
            setattr(room, key, value)
        self.store.async_schedule_save()
        if not room.enabled:
            self._end_manual(entity_id)
        changed = {key for key, value in room.settings_dict().items() if old_settings[key] != value}
        if changed & {"manual_change", "manual_duration"} and entity_id in self.store.manual:
            self._schedule_manual_end(entity_id)
        if "presence_entity" in changed:
            self._track_presence_entities()
            self._async_update_profile()
        if room.enabled and not was_enabled:
            await self.async_evaluate(entity_id, Reason.FORCE)
        else:
            await self.async_evaluate(entity_id, Reason.EDIT)
        return room

    async def async_set_room(self, room: RoomSchedule) -> None:
        """Create or replace a room schedule."""
        existing = self.store.rooms.get(room.entity_id)
        if existing is None:
            self._set_room(room)
            await self.async_evaluate(room.entity_id, Reason.EDIT)
            return
        await self.async_update_room(
            room.entity_id,
            enabled=room.enabled,
            home=room.home,
            away=room.away,
            vacation=room.vacation,
        )

    async def async_copy_room(self, source: str, targets: list[str]) -> None:
        """Copy the home, away and vacation schedules of one room to other rooms."""
        room = self._require_room(source)
        for target in targets:
            if target == source:
                continue
            existing = self.store.rooms.get(target)
            await self.async_set_room(
                RoomSchedule(
                    entity_id=target,
                    enabled=existing.enabled if existing else True,
                    home=deepcopy(room.home),
                    away=deepcopy(room.away),
                    vacation=deepcopy(room.vacation),
                )
            )

    async def async_reorder_rooms(self, order: list[str]) -> None:
        """Put the rooms in this order; rooms that are not listed go last."""
        rooms = self.store.rooms
        ordered = [entity_id for entity_id in dict.fromkeys(order) if entity_id in rooms]
        ordered += [entity_id for entity_id in rooms if entity_id not in ordered]
        reordered = {entity_id: rooms[entity_id] for entity_id in ordered}
        rooms.clear()
        rooms.update(reordered)
        self.store.async_schedule_save()
        self._notify()

    async def async_resume(self, entity_id: str) -> None:
        """Re-apply the current block now, overriding manual changes."""
        self._require_room(entity_id)
        await self.async_evaluate(entity_id, Reason.FORCE)

    def _set_room(self, room: RoomSchedule) -> None:
        self.store.rooms[room.entity_id] = room
        self.store.async_schedule_save()
        self._track_climate_entities()
        async_dispatcher_send(self.hass, SIGNAL_ROOM_ADDED, room.entity_id)

    # ------------------------------------------------------------------
    # Entity registry: renamed or removed climate entities

    @callback
    def _registry_updated(self, event: Event[er.EventEntityRegistryUpdatedData]) -> None:
        data = event.data
        entity_id = data["entity_id"]
        if data["action"] == "update" and (old := data.get("old_entity_id")):
            if old in self.store.rooms:
                self._rename_room(old, entity_id)
        elif data["action"] == "remove" and entity_id in self.store.rooms:
            self._create_missing_issue(entity_id)
        elif data["action"] == "create":
            ir.async_delete_issue(self.hass, DOMAIN, f"entity_missing_{entity_id}")

    def _rename_room(self, old: str, new: str) -> None:
        _LOGGER.info("Climate entity %s was renamed to %s", old, new)
        room = self.store.rooms.pop(old)
        room.entity_id = new
        self.store.rooms[new] = room
        for runtime in (self.store.last_applied, self.store.room_presence, self.store.manual):
            if (value := runtime.pop(old, None)) is not None:
                runtime[new] = value
        self.store.async_schedule_save()
        self.store.async_schedule_runtime_save()
        # Entities and listeners are keyed on the entity id: start over.
        self.hass.config_entries.async_schedule_reload(self.entry.entry_id)

    def _check_missing_entities(self) -> None:
        registry = er.async_get(self.hass)
        for entity_id in self.store.rooms:
            if self.hass.states.get(entity_id) is None and registry.async_get(entity_id) is None:
                self._create_missing_issue(entity_id)

    def _create_missing_issue(self, entity_id: str) -> None:
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            f"entity_missing_{entity_id}",
            is_fixable=True,
            severity=ir.IssueSeverity.WARNING,
            translation_key="entity_missing",
            translation_placeholders={"entity_id": entity_id},
            data={"entity_id": entity_id},
        )

    # ------------------------------------------------------------------
    # State for entities and the panel

    def room_status(self, entity_id: str) -> dict[str, Any]:
        """Return the live status of a room."""
        segment = self.segments.get(entity_id)
        room = self.store.rooms.get(entity_id)
        end = segment.end.isoformat() if segment and segment.end else None
        manual = self.store.manual.get(entity_id)
        overridden_until = None
        if manual and room:
            # When the schedule takes over again; None while it holds until restored.
            overridden_until = end if room.manual_change == MANUAL_NEXT_BLOCK else manual["until"]
        return {
            "profile": self._profile_of(room) if room else self.profile,
            "temperature": segment.temperature if segment else None,
            "start": segment.start.isoformat() if segment and segment.start else None,
            "end": end,
            "next_temperature": segment.next_temperature if segment and segment.end else None,
            "pending": entity_id in self.pending,
            "overridden": manual is not None,
            "overridden_until": overridden_until,
            "last_error": self.errors.get(entity_id),
        }

    def as_dict(self) -> dict[str, Any]:
        """Return everything the panel needs."""
        return {
            "unit": self.store.unit,
            "presence": {
                "mode": self.presence_mode,
                "profile": self.profile,
                "entity_id": self.presence_entity,
                "detected_home": self.detected_home,
            },
            "vacation": {
                "mode": self.vacation_mode,
                "active": self.vacation_active,
                "entity_id": self.vacation_entity,
                "detected": self.detected_vacation,
                "over_away": self.vacation_over_away,
            },
            "rooms": [
                {
                    **room.as_dict(),
                    "presence": self.room_presence(entity_id),
                    "status": self.room_status(entity_id),
                }
                for entity_id, room in self.store.rooms.items()
            ],
        }

    @callback
    def _notify(self) -> None:
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)


def _setpoint(state: State) -> tuple[Any, ...]:
    """Return what can be changed on a thermostat by hand."""
    attrs = state.attributes
    return (
        state.state,
        attrs.get("temperature"),
        attrs.get("target_temp_low"),
        attrs.get("target_temp_high"),
        attrs.get("preset_mode"),
    )


class RoomNotFoundError(ServiceValidationError):
    """Raised when a climate entity has no schedule."""

    def __init__(self, entity_id: str) -> None:
        """Initialize the error."""
        super().__init__(
            translation_domain=DOMAIN,
            translation_key="room_not_found",
            translation_placeholders={"entity_id": entity_id},
        )
