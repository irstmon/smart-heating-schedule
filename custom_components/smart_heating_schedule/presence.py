"""Decide whether anyone is home, or whether it is a vacation day, from an entity."""

from __future__ import annotations

from homeassistant.const import (
    STATE_HOME,
    STATE_OFF,
    STATE_ON,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
)
from homeassistant.core import State


def is_home(state: State | None, on_means_home: bool = True) -> bool | None:
    """Return True when home, False when away, None when presence is unknown.

    - ``zone``: the state is the number of people in the zone.
    - ``binary_sensor`` / ``input_boolean``: ``on`` means someone is home,
      or away when ``on_means_home`` is False.
    - ``person`` / ``device_tracker`` / ``group``: ``home`` (or ``on`` for
      groups of binary entities) means someone is home.
    """
    if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
        return None
    if state.domain == "zone":
        try:
            return float(state.state) > 0
        except ValueError:
            return None
    if state.domain in ("binary_sensor", "input_boolean"):
        return (state.state == STATE_ON) == on_means_home
    return state.state in (STATE_HOME, STATE_ON)


def is_vacation(state: State | None, on_means_vacation: bool = True) -> bool | None:
    """Return whether today is a vacation day, None when unknown.

    ``on`` of a binary sensor, input boolean or calendar (while an event is
    running) means a vacation day, or a workday when ``on_means_vacation`` is
    False.
    """
    if state is None or state.state not in (STATE_ON, STATE_OFF):
        return None
    return (state.state == STATE_ON) == on_means_vacation
