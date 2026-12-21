"""Tests for per-room settings: presence, manual changes, temperature sensor and order."""

from __future__ import annotations

from datetime import datetime
from typing import Any
from zoneinfo import ZoneInfo

from freezegun.api import FrozenDateTimeFactory
from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.smart_heating_schedule.const import DOMAIN, PRESENCE_DEBOUNCE
from custom_components.smart_heating_schedule.models import Block, default_room

from .conftest import CLIMATE, setup_integration

TZ = ZoneInfo("Europe/Amsterdam")
OFFICE = "climate.office"
SENSOR = "sensor.living_room_scheduled_temperature"


@pytest.fixture(autouse=True)
async def amsterdam(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    """Run at Monday 26 October 2026 12:00 in Amsterdam, with someone home."""
    await hass.config.async_set_time_zone("Europe/Amsterdam")
    freezer.move_to(datetime(2026, 10, 26, 12, 0, tzinfo=TZ))
    hass.states.async_set("zone.home", "1")


@pytest.fixture
def set_temperature(hass: HomeAssistant) -> list:
    """Mock the climate services and return the set_temperature calls."""
    async_mock_service(hass, "climate", "set_hvac_mode")
    return async_mock_service(hass, "climate", "set_temperature")


def thermostat(
    hass: HomeAssistant, attrs: dict[str, Any], temperature: float, entity_id: str = CLIMATE
) -> None:
    """Report a setpoint, as the thermostat would after a command or a change by hand."""
    hass.states.async_set(entity_id, "heat", {**attrs, "temperature": temperature})


async def move_to(hass: HomeAssistant, freezer: FrozenDateTimeFactory, when: datetime) -> None:
    freezer.move_to(when)
    async_fire_time_changed(hass, when)
    await hass.async_block_till_done()


async def start_with_room(
    hass: HomeAssistant, config_entry: MockConfigEntry, heat_state: dict[str, Any], **settings: Any
) -> Any:
    """Set up a scheduled living room whose thermostat follows the 20° block."""
    thermostat(hass, heat_state, 17)
    await setup_integration(hass, config_entry)
    engine = config_entry.runtime_data
    await engine.async_add_room(CLIMATE)
    if settings:
        await engine.async_update_room(CLIMATE, settings=settings)
    await hass.async_block_till_done()
    thermostat(hass, heat_state, 20)
    await hass.async_block_till_done()
    assert not engine.room_status(CLIMATE)["overridden"]
    return engine


# ----------------------------------------------------------------------
# Presence per room


async def test_room_presence_select(
    hass: HomeAssistant, config_entry: MockConfigEntry, set_temperature, heat_state
) -> None:
    thermostat(hass, heat_state, 20, OFFICE)
    engine = await start_with_room(hass, config_entry, heat_state)
    await engine.async_add_room(OFFICE)
    await hass.async_block_till_done()
    assert hass.states.get("select.office_presence").state == "house"

    # Only the office uses its away schedule.
    await hass.services.async_call(
        "select",
        "select_option",
        {"entity_id": "select.office_presence", "option": "away"},
        blocking=True,
    )
    await hass.async_block_till_done()
    assert set_temperature[-1].data == {"entity_id": OFFICE, "temperature": 16.0}
    assert engine.room_status(OFFICE)["profile"] == "away"
    assert engine.room_status(CLIMATE)["profile"] == "home"
    assert engine.profile == "home"
    assert hass.states.get("sensor.office_scheduled_temperature").attributes["profile"] == "away"
    assert hass.states.get("select.office_presence").state == "away"
    assert (
        next(r for r in engine.as_dict()["rooms"] if r["entity_id"] == OFFICE)["presence"] == "away"
    )

    # The house goes away; a room set to Home stays home.
    calls = len(set_temperature)
    await engine.async_set_room_presence(CLIMATE, "home")
    await engine.async_set_presence_mode("away")
    await hass.async_block_till_done()
    assert len(set_temperature) == calls
    assert engine.room_status(CLIMATE)["profile"] == "home"

    # Following the house again picks up the house's Away.
    await engine.async_set_room_presence(CLIMATE, "house")
    await hass.async_block_till_done()
    assert set_temperature[-1].data == {"entity_id": CLIMATE, "temperature": 16.0}

    # The room's presence survives a restart.
    assert await hass.config_entries.async_reload(config_entry.entry_id)
    await hass.async_block_till_done()
    assert config_entry.runtime_data.room_presence(OFFICE) == "away"
    assert config_entry.runtime_data.room_presence(CLIMATE) == "house"


async def test_room_presence_entity(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    hass.states.async_set("person.nedial", "home")
    engine = await start_with_room(hass, config_entry, heat_state, presence_entity="person.nedial")

    # The person leaves while others are home: only this room goes away.
    hass.states.async_set("person.nedial", "not_home")
    await hass.async_block_till_done()
    await move_to(hass, freezer, datetime(2026, 10, 26, 12, 0, PRESENCE_DEBOUNCE + 1, tzinfo=TZ))
    assert set_temperature[-1].data["temperature"] == 16.0
    assert engine.profile == "home"
    assert engine.room_status(CLIMATE)["profile"] == "away"
    thermostat(hass, heat_state, 16)

    # The house's manual Home or Away wins over the room's presence entity.
    await engine.async_set_presence_mode("home")
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 20.0
    thermostat(hass, heat_state, 20)
    await engine.async_set_presence_mode("auto")
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 16.0
    thermostat(hass, heat_state, 16)

    # Without its own entity the room follows the house's presence entity.
    await engine.async_update_room(CLIMATE, settings={"presence_entity": None})
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 20.0

    # Settings are stored with the schedule.
    await engine.async_update_room(CLIMATE, settings={"presence_entity": "person.nedial"})
    assert await hass.config_entries.async_reload(config_entry.entry_id)
    await hass.async_block_till_done()
    room = config_entry.runtime_data.store.rooms[CLIMATE]
    assert room.presence_entity == "person.nedial"
    assert config_entry.runtime_data.room_status(CLIMATE)["profile"] == "away"


# ----------------------------------------------------------------------
# Manual changes


async def test_manual_change_for_a_set_time(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start_with_room(
        hass, config_entry, heat_state, manual_change="timer", manual_duration=120
    )
    assert len(set_temperature) == 1

    await move_to(hass, freezer, datetime(2026, 10, 26, 21, 0, tzinfo=TZ))
    thermostat(hass, heat_state, 23)
    await hass.async_block_till_done()
    status = engine.room_status(CLIMATE)
    assert status["overridden"]
    until = datetime(2026, 10, 26, 23, 0, tzinfo=TZ)
    assert dt_util.parse_datetime(status["overridden_until"]) == until
    assert dt_util.parse_datetime(hass.states.get(SENSOR).attributes["overridden_until"]) == until

    # Changed again in the same block: the timer starts over.
    await move_to(hass, freezer, datetime(2026, 10, 26, 21, 15, tzinfo=TZ))
    thermostat(hass, heat_state, 24)
    await hass.async_block_till_done()
    until = datetime(2026, 10, 26, 23, 15, tzinfo=TZ)
    assert dt_util.parse_datetime(engine.room_status(CLIMATE)["overridden_until"]) == until

    # The 22:00 block waits for the timer.
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 0, 1, tzinfo=TZ))
    assert len(set_temperature) == 1

    # Another change by hand starts the timer over.
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 30, tzinfo=TZ))
    thermostat(hass, heat_state, 22)
    await hass.async_block_till_done()
    until = datetime(2026, 10, 27, 0, 30, tzinfo=TZ)
    assert dt_util.parse_datetime(engine.room_status(CLIMATE)["overridden_until"]) == until
    await move_to(hass, freezer, datetime(2026, 10, 26, 23, 0, 1, tzinfo=TZ))
    assert len(set_temperature) == 1

    await move_to(hass, freezer, datetime(2026, 10, 27, 0, 30, 1, tzinfo=TZ))
    assert set_temperature[-1].data["temperature"] == 18.0
    assert not engine.room_status(CLIMATE)["overridden"]


async def test_timer_keeps_running_while_thermostat_is_unavailable(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start_with_room(
        hass, config_entry, heat_state, manual_change="timer", manual_duration=30
    )
    await move_to(hass, freezer, datetime(2026, 10, 26, 12, 15, tzinfo=TZ))
    thermostat(hass, heat_state, 23)
    await hass.async_block_till_done()
    until = engine.room_status(CLIMATE)["overridden_until"]
    assert until == "2026-10-26T11:45:00+00:00"

    # A short outage is not another change by hand: the timer goes on.
    await move_to(hass, freezer, datetime(2026, 10, 26, 12, 30, tzinfo=TZ))
    hass.states.async_set(CLIMATE, STATE_UNAVAILABLE, {})
    await hass.async_block_till_done()
    thermostat(hass, heat_state, 23)
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["overridden_until"] == until

    # Another change by hand still starts it over.
    await move_to(hass, freezer, datetime(2026, 10, 26, 12, 35, tzinfo=TZ))
    thermostat(hass, heat_state, 24)
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["overridden_until"] == "2026-10-26T12:05:00+00:00"

    await move_to(hass, freezer, datetime(2026, 10, 26, 13, 5, 1, tzinfo=TZ))
    assert set_temperature[-1].data["temperature"] == 20.0
    assert not engine.room_status(CLIMATE)["overridden"]


async def test_timer_runs_out_while_stopped(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    await start_with_room(hass, config_entry, heat_state, manual_change="timer", manual_duration=60)
    thermostat(hass, heat_state, 23)
    await hass.async_block_till_done()
    assert config_entry.runtime_data.room_status(CLIMATE)["overridden"]

    assert await hass.config_entries.async_unload(config_entry.entry_id)
    await hass.async_block_till_done()
    freezer.move_to(datetime(2026, 10, 26, 14, 0, tzinfo=TZ))
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await move_to(hass, freezer, datetime(2026, 10, 26, 14, 0, 1, tzinfo=TZ))
    assert set_temperature[-1].data["temperature"] == 20.0
    assert len(set_temperature) == 2
    assert not config_entry.runtime_data.room_status(CLIMATE)["overridden"]


async def test_manual_change_until_restored(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    events = async_capture_events(hass, "smart_heating_schedule_block_started")
    engine = await start_with_room(hass, config_entry, heat_state, manual_change="hold")
    thermostat(hass, heat_state, 23)
    await hass.async_block_till_done()
    status = engine.room_status(CLIMATE)
    assert status["overridden"]
    assert status["overridden_until"] is None

    # Blocks, presence and schedule edits all wait.
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 0, 1, tzinfo=TZ))
    assert events[-1].data["overridden"] is True
    assert events[-1].data["temperature"] == 18.0
    hass.states.async_set("zone.home", "0")
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 1, tzinfo=TZ))
    assert engine.room_status(CLIMATE)["profile"] == "away"
    room = default_room(CLIMATE, "°C")
    room.away.days["mon"] = [Block(0, 12.0)]
    await engine.async_update_room(CLIMATE, away=room.away)
    await hass.async_block_till_done()
    assert len(set_temperature) == 1

    # It survives a restart.
    assert await hass.config_entries.async_reload(config_entry.entry_id)
    await hass.async_block_till_done()
    engine = config_entry.runtime_data
    assert engine.room_status(CLIMATE)["overridden"]
    await move_to(hass, freezer, datetime(2026, 10, 27, 7, 0, 1, tzinfo=TZ))
    assert len(set_temperature) == 1

    # Restore schedule ends it.
    await engine.async_resume(CLIMATE)
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 16.0
    assert not engine.room_status(CLIMATE)["overridden"]


async def test_hold_ends_when_set_back_by_hand(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start_with_room(hass, config_entry, heat_state, manual_change="hold")
    thermostat(hass, heat_state, 23)
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 0, 1, tzinfo=TZ))
    assert engine.room_status(CLIMATE)["overridden"]

    # A new room temperature reading is not a change by hand.
    hass.states.async_set(
        CLIMATE, "heat", {**heat_state, "temperature": 23, "current_temperature": 19}
    )
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["overridden"]

    # Set to the current block by hand: the schedule takes over again.
    thermostat(hass, heat_state, 18)
    await hass.async_block_till_done()
    assert not engine.room_status(CLIMATE)["overridden"]
    await move_to(hass, freezer, datetime(2026, 10, 27, 7, 0, 1, tzinfo=TZ))
    assert set_temperature[-1].data["temperature"] == 20.0
    assert len(set_temperature) == 2


async def test_hold_is_kept_when_a_block_wants_the_same_temperature(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start_with_room(hass, config_entry, heat_state, manual_change="hold")
    thermostat(hass, heat_state, 18)
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["overridden"]

    # The 22:00 block happens to want 18° as well: the hold goes on.
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 0, 1, tzinfo=TZ))
    hass.states.async_set(
        CLIMATE, "heat", {**heat_state, "temperature": 18, "current_temperature": 19}
    )
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["overridden"]
    await move_to(hass, freezer, datetime(2026, 10, 27, 7, 0, 1, tzinfo=TZ))
    assert len(set_temperature) == 1


async def test_changing_the_manual_setting(
    hass: HomeAssistant, config_entry: MockConfigEntry, freezer, set_temperature, heat_state
) -> None:
    engine = await start_with_room(hass, config_entry, heat_state, manual_change="hold")
    thermostat(hass, heat_state, 23)
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 0, 1, tzinfo=TZ))
    assert len(set_temperature) == 1

    # Until the next block: that block has started, so it is applied now.
    await engine.async_update_room(CLIMATE, settings={"manual_change": "next_block"})
    await hass.async_block_till_done()
    assert set_temperature[-1].data["temperature"] == 18.0
    assert not engine.room_status(CLIMATE)["overridden"]
    thermostat(hass, heat_state, 18)

    # A timer that is shorter than the change already lasted ends it right away.
    await engine.async_update_room(CLIMATE, settings={"manual_change": "hold"})
    await move_to(hass, freezer, datetime(2026, 10, 26, 22, 10, tzinfo=TZ))
    thermostat(hass, heat_state, 23)
    await move_to(hass, freezer, datetime(2026, 10, 26, 23, 30, tzinfo=TZ))
    assert engine.room_status(CLIMATE)["overridden"]
    await engine.async_update_room(
        CLIMATE, settings={"manual_change": "timer", "manual_duration": 60}
    )
    await move_to(hass, freezer, datetime(2026, 10, 26, 23, 30, 1, tzinfo=TZ))
    assert set_temperature[-1].data["temperature"] == 18.0
    assert len(set_temperature) == 3
    assert not engine.room_status(CLIMATE)["overridden"]

    # Turning the schedule off ends a manual change.
    thermostat(hass, heat_state, 18)
    thermostat(hass, heat_state, 23)
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["overridden"]
    await engine.async_update_room(CLIMATE, enabled=False)
    assert not engine.room_status(CLIMATE)["overridden"]
    assert CLIMATE not in engine.store.manual


# ----------------------------------------------------------------------
# Websocket API


async def _result(client) -> dict:
    while (msg := await client.receive_json())["type"] != "result":
        pass
    return msg


async def test_websocket_room_settings_and_order(
    hass: HomeAssistant, config_entry: MockConfigEntry, set_temperature, heat_state, hass_ws_client
) -> None:
    thermostat(hass, heat_state, 20, OFFICE)
    engine = await start_with_room(hass, config_entry, heat_state)
    await engine.async_add_room(OFFICE)
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/room/save",
            "entity_id": CLIMATE,
            "temperature_sensor": "sensor.living_room_temperature",
            "manual_change": "timer",
            "manual_duration": 60,
            "presence_entity": "person.nedial",
        }
    )
    msg = await _result(client)
    assert msg["success"]
    assert msg["result"]["temperature_sensor"] == "sensor.living_room_temperature"
    assert msg["result"]["manual_change"] == "timer"
    assert msg["result"]["manual_duration"] == 60
    assert msg["result"]["presence_entity"] == "person.nedial"

    for invalid in (
        {"temperature_sensor": "climate.office"},
        {"presence_entity": "light.kitchen"},
        {"manual_change": "forever"},
        {"manual_duration": 5},
    ):
        await client.send_json_auto_id(
            {"type": f"{DOMAIN}/room/save", "entity_id": CLIMATE, **invalid}
        )
        msg = await _result(client)
        assert msg["error"]["code"] == "invalid_format", invalid

    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/room/save", "entity_id": CLIMATE, "temperature_sensor": None}
    )
    assert (await _result(client))["result"]["temperature_sensor"] is None

    await client.send_json_auto_id({"type": f"{DOMAIN}/room/reorder", "entity_ids": [OFFICE]})
    assert (await _result(client))["success"]
    assert list(engine.store.rooms) == [OFFICE, CLIMATE]
    assert [room["entity_id"] for room in engine.as_dict()["rooms"]] == [OFFICE, CLIMATE]

    # The order is stored.
    assert await hass.config_entries.async_reload(config_entry.entry_id)
    await hass.async_block_till_done()
    assert list(config_entry.runtime_data.store.rooms) == [OFFICE, CLIMATE]

    # get_schedule still only returns the schedule.
    response = await hass.services.async_call(
        DOMAIN, "get_schedule", {"entity_id": CLIMATE}, blocking=True, return_response=True
    )
    assert set(response) == {"entity_id", "enabled", "home", "away", "vacation", "unit"}


async def test_websocket_room_presence_for_users(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    set_temperature,
    heat_state,
    hass_ws_client,
    hass_admin_user,
) -> None:
    engine = await start_with_room(hass, config_entry, heat_state)
    hass_admin_user.groups = []
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/room/presence", "entity_id": CLIMATE, "mode": "away"}
    )
    assert (await _result(client))["success"]
    await hass.async_block_till_done()
    assert engine.room_status(CLIMATE)["profile"] == "away"

    for message in (
        {"type": f"{DOMAIN}/room/reorder", "entity_ids": [CLIMATE]},
        {"type": f"{DOMAIN}/room/save", "entity_id": CLIMATE, "manual_change": "hold"},
    ):
        await client.send_json_auto_id(message)
        assert (await _result(client))["error"]["code"] == "unauthorized"
