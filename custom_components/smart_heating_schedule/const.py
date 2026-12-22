"""Constants for Smart Heating Schedule."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "smart_heating_schedule"
EVENT_BLOCK_STARTED: Final = f"{DOMAIN}_block_started"
TITLE: Final = "Smart Heating Schedule"

STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
RUNTIME_STORAGE_KEY: Final = f"{DOMAIN}.runtime"
RUNTIME_STORAGE_VERSION: Final = 1
SAVE_DELAY: Final = 1

PANEL_URL_PATH: Final = "smart-heating-schedule"
PANEL_COMPONENT: Final = "smart-heating-schedule-panel"
PANEL_ICON: Final = "mdi:radiator"
PANEL_FILENAME: Final = "smart-heating-schedule-panel.js"
STATIC_URL: Final = "/smart_heating_schedule_static"

CONF_PRESENCE_ENTITY: Final = "presence_entity"
CONF_ADMIN_ONLY: Final = "admin_only"
CONF_PRESENCE_ON_STATE: Final = "presence_on_state"
CONF_RESET_PRESET: Final = "reset_preset"
CONF_VACATION_ENTITY: Final = "vacation_entity"
CONF_VACATION_ON_STATE: Final = "vacation_on_state"
CONF_VACATION_FORCED_HOME: Final = "vacation_forced_home"
CONF_VACATION_OVER_AWAY: Final = "vacation_over_away"
DEFAULT_PRESENCE_ENTITY: Final = "zone.home"
PRESENCE_DOMAINS: Final = [
    "zone",
    "person",
    "group",
    "device_tracker",
    "binary_sensor",
    "input_boolean",
]
PRESENCE_DEBOUNCE: Final = 5

PROFILE_HOME: Final = "home"
PROFILE_AWAY: Final = "away"
PROFILES: Final = [PROFILE_HOME, PROFILE_AWAY]
# Used on vacation days by rooms that have a vacation schedule: instead of
# home, or instead of home and away when vacation takes priority over away.
PROFILE_VACATION: Final = "vacation"
PROFILES_WITH_VACATION: Final = [PROFILE_HOME, PROFILE_VACATION, PROFILE_AWAY]

# What decides whether today is a vacation day.
VACATION_DOMAINS: Final = ["binary_sensor", "calendar", "input_boolean"]
# What "on" of the vacation entity means: a vacation day, or a workday (e.g.
# the Workday integration's binary sensor).
VACATION_ON_VACATION: Final = "vacation"
VACATION_ON_WORKDAY: Final = "workday"
VACATION_ON_STATES: Final = [VACATION_ON_VACATION, VACATION_ON_WORKDAY]
VACATION_AUTO: Final = "auto"
VACATION_ON: Final = "on"
VACATION_OFF: Final = "off"
VACATION_MODES: Final = [VACATION_AUTO, VACATION_ON, VACATION_OFF]

PRESENCE_AUTO: Final = "auto"
PRESENCE_MODES: Final = [PRESENCE_AUTO, PROFILE_HOME, PROFILE_AWAY]

# A room's own presence: follow the house, or force a profile for this room only.
ROOM_PRESENCE_HOUSE: Final = "house"
ROOM_PRESENCE_MODES: Final = [ROOM_PRESENCE_HOUSE, PROFILE_HOME, PROFILE_AWAY]

# What a manual change on a thermostat does.
MANUAL_NEXT_BLOCK: Final = "next_block"
MANUAL_TIMER: Final = "timer"
MANUAL_HOLD: Final = "hold"
MANUAL_MODES: Final = [MANUAL_NEXT_BLOCK, MANUAL_TIMER, MANUAL_HOLD]
DEFAULT_MANUAL_DURATION: Final = 120
MIN_MANUAL_DURATION: Final = 15
MAX_MANUAL_DURATION: Final = 24 * 60

WEEKDAYS: Final = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]

SLOT_MINUTES: Final = 15
MINUTES_PER_DAY: Final = 24 * 60

SIGNAL_UPDATED: Final = f"{DOMAIN}_updated"
SIGNAL_ROOM_ADDED: Final = f"{DOMAIN}_room_added"
SIGNAL_ROOM_REMOVED: Final = f"{DOMAIN}_room_removed_{{}}"

ATTR_PROFILE: Final = "profile"
ATTR_BLOCK_START: Final = "block_start"
ATTR_BLOCK_END: Final = "block_end"
ATTR_NEXT_TEMPERATURE: Final = "next_temperature"
ATTR_HEATING_OFF: Final = "heating_off"
ATTR_PENDING: Final = "pending"
ATTR_OVERRIDDEN: Final = "overridden"
ATTR_OVERRIDDEN_UNTIL: Final = "overridden_until"
ATTR_PRESENCE: Final = "presence"
ATTR_LAST_ERROR: Final = "last_error"

SERVICE_RESUME_SCHEDULE: Final = "resume_schedule"
SERVICE_GET_SCHEDULE: Final = "get_schedule"
SERVICE_SET_SCHEDULE: Final = "set_schedule"
