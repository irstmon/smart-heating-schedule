"""Tests for vacation days and vacation schedules."""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any
from zoneinfo import ZoneInfo

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.smart_heating_schedule.const import (
    CONF_ADMIN_ONLY,
    CONF_PRESENCE_ENTITY,
    CONF_VACATION_ENTITY,
    CONF_VACATION_FORCED_HOME,
    CONF_VACATION_ON_STATE,
    CONF_VACATION_OVER_AWAY,
    DOMAIN,
    PRESENCE_DEBOUNCE,
)
from custom_components.smart_heating_schedule.models import (
    room_from_dict,
    week_from_dict,
)

from .conftest import CLIMATE, setup_integration

TZ = ZoneInfo("Europe/Amsterdam")
VACATION = "input_boolean.vacation"
SENSOR = "sensor.living_room_scheduled_temperature"


@pytest.fixture(autouse=True)
async def amsterdam(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """Run at Monday 26 October 2026 12:00 in Amsterdam, with someone home."""
    await hass.config.async_set_time_zone("Europe/Amsterdam")
    freezer.move_to(datetime(2026, 10, 26, 12, 0, tzinfo=TZ))
    hass.states.async_set("zone.home", "1")
    hass.states.async_set(VACATION, "off")


@pytest.fixture
def config_entry(hass: HomeAssistant) -> MockConfigEntry:
    """Return a config entry with a vacation entity."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Smart Heating Schedule",
        options={
            CONF_PRESENCE_ENTITY: "zone.home",
            CONF_VACATION_ENTITY: VACATION,
            CONF_VACATION_ON_STATE: "vacation",
            CONF_VACATION_FORCED_HOME: True,
            CONF_ADMIN_ONLY: False,
        },
    )
    entry.add_to_hass(hass)
    return entry


@pytest.fixture
def set_temperature(hass: HomeAssistant) -> list:
    """Mock the climate services and return the set_temperature calls."""
    async_mock_service(hass, "climate", "set_hvac_mode")
    return async_mock_service(hass, "climate", "set_temperature")


def vacation_week() -> Any:
    """18° until 09:00, then 21°: no early heating, and 21° at noon instead of 20°."""
    day = [{"start": "00:00", "temperature": 18}, {"start": "09:00", "temperature": 21}]
    return week_from_dict(
        {"days": {d: day for d in ("mon", "tue", "wed", "thu", "fri", "sat", "sun")}}
    )


async def settle(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """Let the presence debounce run out."""
    when = dt_util.now() + timedelta(seconds=PRESENCE_DEBOUNCE + 1)
    freezer.move_to(when)
    async_fire_time_changed(hass, when)
    await hass.async_block_till_done()


async def start(
    hass: HomeAssistant, entry: MockConfigEntry, heat_state: dict[str, Any], vacation: bool = True
) -> Any:
    """Set up a scheduled living room, with a vacation schedule unless told otherwise."""
    hass.states.async_set(CLIMATE, "heat", heat_state)
    await setup_integration(hass, entry)
    engine = entry.runtime_data
    await engine.async_add_room(CLIMATE)
    if vacation:
        await engine.async_update_room(CLIMATE, vacation=vacation_week())
    await hass.async_block_till_done()
    return engine


async def test_vacation_day_uses_the_vacation_schedule(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, config_entry, heat_state)
    # No vacation day: adding the vacation schedule sends nothing new.
    assert [call.data["temperature"] for call in set_temperature] == [20.0]
    assert engine.room_status(CLIMATE)["profile"] == "home"
    assert hass.states.get("sensor.smart_heating_schedule_active_schedule").state == "home"

    events = async_capture_events(hass, "smart_heating_schedule_block_started")
    hass.states.async_set(VACATION, "on")
    await settle(hass, freezer)
    assert set_temperature[-1].data == {"entity_id": CLIMATE, "temperature": 21.0}
    assert engine.profile == "vacation"
    assert engine.room_status(CLIMATE)["profile"] == "vacation"
    assert hass.states.get(SENSOR).attributes["profile"] == "vacation"
    profile = hass.states.get("sensor.smart_heating_schedule_active_schedule")
    assert profile.state == "vacation"
    assert profile.attributes["vacation_day"] is True
    assert profile.attributes["vacation_entity"] == VACATION
    assert events[-1].data["reason"] == "presence"
    assert events[-1].data["profile"] == "vacation"

    # The next vacation morning: no early heating.
    await settle(hass, freezer)
    tomorrow = datetime(2026, 10, 27, 7, 0, 1, tzinfo=TZ)
    freezer.move_to(tomorrow)
    async_fire_time_changed(hass, tomorrow)
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["temperature"] == 18.0

    hass.states.async_set(VACATION, "off")
    await settle(hass, freezer)
    assert set_temperature[-1].data["temperature"] == 20.0
    assert engine.profile == "home"


async def test_rooms_without_vacation_schedule_keep_home(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, config_entry, heat_state, vacation=False)
    hass.states.async_set(VACATION, "on")
    await settle(hass, freezer)
    # The house is on vacation, but the room has nothing else to use.
    assert engine.profile == "vacation"
    assert engine.room_status(CLIMATE)["profile"] == "home"
    assert len(set_temperature) == 1


async def test_away_wins_over_vacation(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, config_entry, heat_state)
    hass.states.async_set(VACATION, "on")
    hass.states.async_set("zone.home", "0")
    await settle(hass, freezer)
    assert engine.profile == "away"
    assert set_temperature[-1].data["temperature"] == 16.0


async def test_add_and_remove_vacation_schedule_on_a_vacation_day(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, config_entry, heat_state, vacation=False)
    hass.states.async_set(VACATION, "on")
    await settle(hass, freezer)
    events = async_capture_events(hass, "smart_heating_schedule_block_started")

    await engine.async_update_room(CLIMATE, vacation=vacation_week())
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 21.0
    assert engine.room_status(CLIMATE)["profile"] == "vacation"

    await engine.async_update_room(CLIMATE, vacation=None)
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 20.0
    assert engine.room_status(CLIMATE)["profile"] == "home"
    assert engine.store.rooms[CLIMATE].vacation is None
    # Editing a room is not a block change.
    assert not events


@pytest.mark.parametrize(
    ("entity_id", "on_state", "state", "vacation"),
    [
        ("binary_sensor.workday_sensor", "workday", "on", False),
        ("binary_sensor.workday_sensor", "workday", "off", True),
        ("calendar.vacation", "vacation", "on", True),
        ("calendar.vacation", "vacation", "off", False),
        # Unknown counts as no vacation.
        ("calendar.vacation", "vacation", "unavailable", False),
        ("binary_sensor.workday_sensor", "workday", "unknown", False),
    ],
)
async def test_vacation_entities(
    hass: HomeAssistant,
    freezer,
    set_temperature,
    heat_state,
    entity_id: str,
    on_state: str,
    state: str,
    vacation: bool,
) -> None:
    hass.states.async_set(entity_id, state)
    entry = MockConfigEntry(
        domain=DOMAIN,
        options={
            CONF_PRESENCE_ENTITY: "zone.home",
            CONF_VACATION_ENTITY: entity_id,
            CONF_VACATION_ON_STATE: on_state,
        },
    )
    entry.add_to_hass(hass)
    engine = await start(hass, entry, heat_state)
    assert engine.vacation_active is vacation
    assert engine.room_status(CLIMATE)["profile"] == ("vacation" if vacation else "home")
    assert set_temperature[-1].data["temperature"] == (21.0 if vacation else 20.0)


async def test_vacation_mode_select(
    hass: HomeAssistant, freezer, set_temperature, heat_state
) -> None:
    # Without a vacation entity, vacation is only switched by hand.
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_PRESENCE_ENTITY: "zone.home"})
    entry.add_to_hass(hass)
    engine = await start(hass, entry, heat_state)
    select = "select.smart_heating_schedule_vacation_mode"
    assert hass.states.get(select).state == "auto"
    assert not engine.vacation_active
    assert engine.as_dict()["vacation"] == {
        "mode": "auto",
        "active": False,
        "entity_id": None,
        "detected": None,
        "over_away": False,
    }

    await hass.services.async_call(
        "select", "select_option", {"entity_id": select, "option": "on"}, blocking=True
    )
    await hass.async_block_till_done()
    assert hass.states.get(select).state == "on"
    assert set_temperature[-1].data["temperature"] == 21.0

    # The mode is kept across restarts.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    engine = entry.runtime_data
    assert engine.vacation_mode == "on"
    assert engine.room_status(CLIMATE)["profile"] == "vacation"

    await hass.services.async_call(
        "select", "select_option", {"entity_id": select, "option": "off"}, blocking=True
    )
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 20.0


async def test_vacation_mode_overrides_the_entity(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, config_entry, heat_state)
    hass.states.async_set(VACATION, "on")
    await settle(hass, freezer)
    assert engine.room_status(CLIMATE)["profile"] == "vacation"
    await engine.async_set_vacation_mode("off")
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["profile"] == "home"
    assert engine.as_dict()["vacation"]["detected"] is True


@pytest.mark.parametrize(("forced_home", "profile"), [(True, "vacation"), (False, "home")])
async def test_rooms_set_to_home(
    hass: HomeAssistant,
    freezer,
    set_temperature,
    heat_state,
    forced_home: bool,
    profile: str,
) -> None:
    hass.states.async_set(VACATION, "on")
    entry = MockConfigEntry(
        domain=DOMAIN,
        options={
            CONF_PRESENCE_ENTITY: "zone.home",
            CONF_VACATION_ENTITY: VACATION,
            CONF_VACATION_FORCED_HOME: forced_home,
        },
    )
    entry.add_to_hass(hass)
    engine = await start(hass, entry, heat_state)
    await engine.async_set_room_presence(CLIMATE, "home")
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["profile"] == profile

    # A room set to away is always away.
    await engine.async_set_room_presence(CLIMATE, "away")
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["profile"] == "away"


@pytest.fixture
def over_away_entry(hass: HomeAssistant) -> MockConfigEntry:
    """Return a config entry where vacation takes priority over away, like Tado."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        options={
            CONF_PRESENCE_ENTITY: "zone.home",
            CONF_VACATION_ENTITY: VACATION,
            CONF_VACATION_OVER_AWAY: True,
        },
    )
    entry.add_to_hass(hass)
    return entry


async def test_vacation_over_away(
    hass: HomeAssistant, over_away_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, over_away_entry, heat_state)
    office = "climate.office"
    hass.states.async_set(office, "heat", heat_state)
    await engine.async_add_room(office)
    await hass.async_block_till_done()

    # Nobody home: without vacation, both rooms are away.
    hass.states.async_set("zone.home", "0")
    await settle(hass, freezer)
    assert engine.room_status(CLIMATE)["profile"] == "away"

    # Vacation wins over away: the vacation schedule where there is one,
    # the away schedule elsewhere.
    hass.states.async_set(VACATION, "on")
    await settle(hass, freezer)
    assert engine.profile == "vacation"
    assert engine.room_status(CLIMATE)["profile"] == "vacation"
    assert engine.room_status(office)["profile"] == "away"
    assert engine.as_dict()["vacation"]["over_away"] is True
    temperatures = {call.data["entity_id"]: call.data["temperature"] for call in set_temperature}
    assert temperatures == {CLIMATE: 21.0, office: 16.0}

    # Someone comes home: still vacation, and rooms without a vacation
    # schedule stay away.
    hass.states.async_set("zone.home", "1")
    await settle(hass, freezer)
    assert engine.room_status(CLIMATE)["profile"] == "vacation"
    assert engine.room_status(office)["profile"] == "away"

    # Vacation ends: back to Home/Away.
    hass.states.async_set(VACATION, "off")
    await settle(hass, freezer)
    assert engine.profile == "home"
    assert engine.room_status(CLIMATE)["profile"] == "home"
    assert engine.room_status(office)["profile"] == "home"


@pytest.mark.parametrize("presence", ["home", "away"])
async def test_vacation_over_away_wins_over_rooms_set_by_hand(
    hass: HomeAssistant,
    over_away_entry: MockConfigEntry,
    freezer,
    set_temperature,
    heat_state,
    presence: str,
) -> None:
    hass.states.async_set(VACATION, "on")
    engine = await start(hass, over_away_entry, heat_state)
    await engine.async_set_room_presence(CLIMATE, presence)
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["profile"] == "vacation"


async def _result(client) -> dict:
    while (msg := await client.receive_json())["type"] != "result":
        pass
    return msg


async def test_websocket(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    freezer,
    set_temperature,
    heat_state,
    hass_ws_client,
) -> None:
    engine = await start(hass, config_entry, heat_state, vacation=False)
    client = await hass_ws_client(hass)

    week = vacation_week().as_dict()
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/room/save", "entity_id": CLIMATE, "vacation": week}
    )
    msg = await _result(client)
    assert msg["result"]["vacation"] == week

    await client.send_json_auto_id({"type": f"{DOMAIN}/vacation/set", "mode": "on"})
    assert (await _result(client))["success"]
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["profile"] == "vacation"

    # Saving another schedule keeps the vacation schedule.
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/room/save", "entity_id": CLIMATE, "away": week}
    )
    assert (await _result(client))["result"]["vacation"] == week

    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/room/save", "entity_id": CLIMATE, "vacation": None}
    )
    assert (await _result(client))["result"]["vacation"] is None
    assert engine.room_status(CLIMATE)["profile"] == "home"

    await client.send_json_auto_id({"type": f"{DOMAIN}/vacation/set", "mode": "sometimes"})
    assert not (await _result(client))["success"]


async def test_services_and_copy(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start(hass, config_entry, heat_state)
    response = await hass.services.async_call(
        DOMAIN, "get_schedule", {"entity_id": CLIMATE}, blocking=True, return_response=True
    )
    assert response["vacation"] == vacation_week().as_dict()

    await hass.services.async_call(
        DOMAIN, "set_schedule", {"entity_id": CLIMATE, "vacation": None}, blocking=True
    )
    assert engine.store.rooms[CLIMATE].vacation is None

    await hass.services.async_call(
        DOMAIN,
        "set_schedule",
        {"entity_id": CLIMATE, "vacation": response["vacation"]},
        blocking=True,
    )
    assert engine.store.rooms[CLIMATE].vacation == vacation_week()

    # A new room created by set_schedule, and copying, take the vacation schedule along.
    office = "climate.office"
    hass.states.async_set(office, "heat", heat_state)
    await hass.services.async_call(
        DOMAIN,
        "set_schedule",
        {"entity_id": office, "vacation": response["vacation"]},
        blocking=True,
    )
    assert engine.store.rooms[office].vacation == vacation_week()
    await engine.async_update_room(office, vacation=None)
    await engine.async_copy_room(CLIMATE, [office])
    assert engine.store.rooms[office].vacation == vacation_week()


def test_stored_rooms_without_vacation() -> None:
    """Schedules stored before vacation schedules existed still load."""
    day = [{"start": "00:00", "temperature": 18}]
    week = {"days": {d: day for d in ("mon", "tue", "wed", "thu", "fri", "sat", "sun")}}
    room = room_from_dict({"entity_id": CLIMATE, "enabled": True, "home": week, "away": week})
    assert room.vacation is None
    assert room.as_dict()["vacation"] is None
    assert room.week("vacation") is room.home
    room.vacation = week_from_dict(week)
    assert room_from_dict(room.as_dict()).vacation == room.vacation
