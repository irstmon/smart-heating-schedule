"""Selects to force the home or away schedules, like Tado's manual Home/Away, and vacation."""

from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import SmartHeatingConfigEntry
from .const import PRESENCE_MODES, ROOM_PRESENCE_MODES, SIGNAL_ROOM_ADDED, VACATION_MODES
from .engine import ScheduleEngine
from .entity import GlobalEntity, RoomEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: SmartHeatingConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the presence selects."""
    engine = entry.runtime_data
    async_add_entities(
        [
            PresenceModeSelect(engine),
            VacationModeSelect(engine),
            *(RoomPresenceSelect(engine, entity_id) for entity_id in engine.store.rooms),
        ]
    )

    @callback
    def _room_added(entity_id: str) -> None:
        async_add_entities([RoomPresenceSelect(engine, entity_id)])

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_ROOM_ADDED, _room_added))


class PresenceModeSelect(GlobalEntity, SelectEntity):
    """Auto follows the presence entity; Home and Away force a profile."""

    _attr_options = PRESENCE_MODES

    def __init__(self, engine: ScheduleEngine) -> None:
        """Initialize the select."""
        super().__init__(engine, "presence_mode")

    @property
    def current_option(self) -> str:
        """Return the presence mode."""
        return self.engine.presence_mode

    async def async_select_option(self, option: str) -> None:
        """Change the presence mode."""
        await self.engine.async_set_presence_mode(option)


class VacationModeSelect(GlobalEntity, SelectEntity):
    """Auto follows the vacation entity; On and Off force it."""

    _attr_options = VACATION_MODES

    def __init__(self, engine: ScheduleEngine) -> None:
        """Initialize the select."""
        super().__init__(engine, "vacation_mode")

    @property
    def current_option(self) -> str:
        """Return the vacation mode."""
        return self.engine.vacation_mode

    async def async_select_option(self, option: str) -> None:
        """Change the vacation mode."""
        await self.engine.async_set_vacation_mode(option)


class RoomPresenceSelect(RoomEntity, SelectEntity):
    """House follows the house's presence; Home and Away force a profile for one room."""

    _attr_options = ROOM_PRESENCE_MODES

    def __init__(self, engine: ScheduleEngine, climate_entity_id: str) -> None:
        """Initialize the select."""
        super().__init__(engine, climate_entity_id, "room_presence")

    @property
    def available(self) -> bool:
        """Return whether the room still exists."""
        return self.climate_entity_id in self.engine.store.rooms

    @property
    def current_option(self) -> str:
        """Return the room's presence mode."""
        return self.engine.room_presence(self.climate_entity_id)

    async def async_select_option(self, option: str) -> None:
        """Change the room's presence mode."""
        await self.engine.async_set_room_presence(self.climate_entity_id, option)
