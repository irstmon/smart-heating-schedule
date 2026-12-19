"""Diagnostics for Smart Heating Schedule."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

from . import SmartHeatingConfigEntry


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: SmartHeatingConfigEntry
) -> dict[str, Any]:
    """Return schedules, live status and options."""
    engine = entry.runtime_data
    return {
        "options": dict(entry.options),
        "state": engine.as_dict(),
        "last_applied": engine.store.last_applied,
        "room_presence": engine.store.room_presence,
        "vacation_mode": engine.store.vacation_mode,
        "manual": engine.store.manual,
    }
