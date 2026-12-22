# Smart Heating Schedule

Weekly heating schedules for **any thermostat** in Home Assistant, edited on a timeline inspired by Tado's Smart Schedule.

![Room schedule](docs/images/room.png)

The integration adds a **Smart Heating Schedule** page to the sidebar. On it you can:

- see every thermostat at a glance: its room, current temperature (from the thermostat or a temperature sensor of your choice) and today's schedule, in the order you choose
- give each thermostat a weekly **Home** and **Away** schedule, and optionally a **Vacation** schedule that replaces Home on vacation days
- see every day of the week (Monday to Sunday) as a coloured timeline, which expands into its time blocks
- add, edit and delete time blocks on a 15-minute grid. Overlapping blocks are shortened or replaced, as in Tado.
- set a block to a temperature or to **Off** (frost protection on devices that can't turn off)
- use **Every day** to edit one schedule for the whole week, or **By day** to give each day its own
- copy one day and paste it onto another, or copy a whole schedule to other rooms
- switch Home and Away automatically from presence (`zone.home` by default), or set it by hand, for the whole house or per room
- switch to the vacation schedules automatically from a calendar, a switch or the Workday integration, or by hand
- see when someone changed a thermostat by hand, what it was set to and when the schedule takes over again, and go back to the schedule with one tap (**Restore schedule**)
- choose per room how long a manual change lasts: until the next block, for a set time, or until you restore the schedule
- react to block changes in automations with the `smart_heating_schedule_block_started` [event](#events)

It is vendor agnostic: it works with Tado, Netatmo, Zigbee/Z-Wave radiator valves, `generic_thermostat`, Ecobee, Nest and any other `climate` entity. Celsius and Fahrenheit both work, and the UI follows your Home Assistant theme, language (English, German, Dutch, French, Spanish, Italian, Polish, Portuguese, Russian, Turkish and Simplified Chinese included) and 12/24-hour setting.

| Overview | Edit a time block | Light theme |
| --- | --- | --- |
| ![Overview](docs/images/overview.png) | ![Edit block](docs/images/edit-block.png) | ![Light theme](docs/images/room-light.png) |

## Installation

### Marketplace (Home Assistant 2026.11 and newer)

Since 2026.11, HACS is built into Home Assistant as the **Marketplace**, so there is nothing to install first.

1. Go to **Settings → Marketplace** and search for **Smart Heating Schedule**.
2. Open it and choose **Install**, then **Install** again to confirm. The first time you install something from the Marketplace, Home Assistant asks you to accept a notice: choose **I understand the risks and agree**.
3. The integration's setup opens when the download is done. If it doesn't, go to **Settings → Devices & services → Add integration** and pick **Smart Heating Schedule**. If Home Assistant asks for a restart under **Settings → System → Repairs**, restart first.

If it doesn't show up in the search, choose **Add from link** (top right), enter `talhaucar/smart-heating-schedule` and choose **Add**. Home Assistant may ask you to connect a GitHub account first. Then open it and continue from step 2.

Installed it through HACS before? When you update Home Assistant to 2026.11, the Marketplace takes over everything HACS installed, so Smart Heating Schedule keeps getting updates without any action from you.

### HACS (Home Assistant 2026.10 and older)

1. Open HACS and search for **Smart Heating Schedule**.
2. Download it and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration** and pick **Smart Heating Schedule**.

If it doesn't show up in the search, add it as a custom repository instead: in HACS, open the menu (⋮) → **Custom repositories**, add `https://github.com/talhaucar/smart-heating-schedule` with type **Integration**, then continue from step 2.

### Manual

Copy `custom_components/smart_heating_schedule` into your `config/custom_components` folder, restart, and add the integration as above.

Requires Home Assistant 2026.3 or newer.

## Using it

1. Open **Smart Heating Schedule** in the sidebar and choose **Add thermostat**. The thermostat starts with a default schedule: Home 18° / 20° from 07:00 / 18° from 22:00, and Away 16° all day (64° / 68° / 64° and 61° °F).
2. Tap a day to see its time blocks. Tap a block to change its times or temperature, or use **Add time block**.
3. Use the **Home | Vacation | Away** switch at the top to edit the away schedule, or to create a [vacation schedule](#vacation).
4. To use the same schedule every day, choose **Every day** under that switch: there is then one 24-hour card, and every change applies to all seven days. Switching to Every day while the days differ asks before today's schedule replaces the other days. Under **By day**, you can copy one day and paste it onto others.

Changes are saved immediately, like in the Tado app.

To change the order of the thermostats on the overview, use the **Reorder** button (⇅) at the top: drag the rooms by their handle or use the arrows, then choose **Done**.

### Room settings

The gear button at the top of a room's page opens its settings:

<img src="docs/images/room-settings.png" alt="Room settings" width="640">

| Setting | What it does |
| --- | --- |
| **Presence** | **Follow house** (default) uses the house's Presence control. **Home** or **Away** always uses that schedule for this room, whatever the rest of the house does. Also available as the entity `select.<room>_presence`, so automations can set it. |
| **Presence entity** | Decides home or away for this room while the house is on **Auto**, instead of the house's presence entity. For example, a home office can follow `person.me` while the rest of the house follows `zone.home`. |
| **Manual changes** | How long a change made on the thermostat lasts: **Until the next time block** (default), **For a set time** (30 minutes to 12 hours), or **Until I restore the schedule**. See [Manual changes](#manual-changes). |
| **Room temperature** | Which sensor's temperature the overview shows: the thermostat's own (default) or a temperature sensor. This only changes what is shown: the thermostat still heats according to its own sensor. |

Presence, Manual changes and Room temperature are administrator settings, except the Home/Away choice, which every user can change, like the house's Presence control.

### How the schedule is applied

- A thermostat only gets a command **when the wanted temperature changes**: at a block boundary, when Home/Away or vacation switches, or when you edit the current block. Back-to-back blocks with the same temperature (including across midnight) don't trigger anything. This keeps the number of commands low, which matters for cloud APIs with rate limits (such as Tado's).
- **A manual change on the thermostat holds until the next block** by default, the same as Tado's "until next time block". Each room can keep it for a set time or until you restore the schedule instead: see [Manual changes](#manual-changes). The panel marks a thermostat that was changed by hand in orange, shows its own setpoint next to the scheduled one and when the schedule takes over again, and offers **Restore schedule** to go back to the schedule right away; in automations, use the action `smart_heating_schedule.resume_schedule`. The scheduled temperature sensor has an `overridden` attribute that is true while a manual change is active, and `overridden_until` with the time the schedule takes over again.
- After a restart, a block is only applied again if it isn't the block that was last applied, so restarts don't undo manual changes.
- If a thermostat is unavailable, the block is applied as soon as it comes back. If a command fails, it is retried after 5 minutes and the error is shown in the panel.

#### Manual changes

The **Manual changes** room setting decides how long a change made on the thermostat (or by another app or automation) lasts:

- **Until the next time block** (default): the next block, or a Home/Away switch, sets the thermostat back to the schedule.
- **For a set time**: the change lasts for the chosen time, also across block boundaries and Home/Away switches, as with Tado's timer. Another change by hand starts the timer over.
- **Until I restore the schedule**: the change lasts until you choose **Restore schedule** or call `smart_heating_schedule.resume_schedule`.

While a timed or held change lasts, nothing is sent to that thermostat: not at block boundaries, not when Home/Away switches and not when you edit the schedule. It ends early when you restore the schedule, turn the smart schedule off and on, or set the thermostat back to the current block's temperature by hand. Timers and held changes survive restarts; a timer that ran out while Home Assistant was stopped ends at startup.

How each thermostat is handled depends on what it supports:

| Device supports | What is sent |
| --- | --- |
| A single setpoint | `climate.set_temperature` with `temperature` |
| Only a low/high range (`heat_cool`) | `target_temp_low` = the scheduled temperature; `target_temp_high` is kept, or raised if needed |
| Device is off, in `auto` (its own schedule) or cooling | The `hvac_mode` is switched to `heat` (or `heat_cool`, or `auto` if that's all it has) |
| An **Off** block | `hvac_mode: off`, or the device's minimum temperature if it can't turn off |

Temperatures are clamped to each device's `min_temp` / `max_temp`.

#### Thermostat presets

Some thermostats (e.g. `generic_thermostat`) keep a preset such as `comfort` or `eco` active after a new temperature is set, and may restore the preset's own temperature later. Turn on **Leave thermostat presets** under **Settings → Devices & services → Smart Heating Schedule → Configure** to switch an active preset to `none` before each scheduled temperature. Thermostats without a `none` preset only switch from `away` to `home` (e.g. Tado's home/away); other presets are left alone. While the option is on, a preset chosen on the thermostat counts as a manual change. The option is off by default.

### Home and Away

The **Presence** control at the top of the panel, also available as the entity `select.smart_heating_schedule_presence_mode`, has three modes:

- **Auto**: follows the presence entity. The default is `zone.home`, which counts as away when nobody is in it. You can choose another entity under **Settings → Devices & services → Smart Heating Schedule → Configure**:
  - a `person`, `device_tracker` or `group`: away when it isn't `home`
  - a `binary_sensor` or `input_boolean`: away when it is `off`. For a sensor that is `on` while nobody is home, such as a vacation switch, set **Binary sensor "on" means** to **Away** in the same place.
- **Home** / **Away**: forces one profile, like Tado's manual Home/Away.

Presence changes are debounced by a few seconds. If presence is unknown, the home schedule is used.

Rooms can also have their own presence, in their [room settings](#room-settings). Which profile a room uses is decided in this order:

1. A room set to **Home** or **Away** always uses that schedule.
2. Otherwise the house's **Home** or **Away** applies, so setting the house to Away (for example for a holiday) still switches every room that follows the house.
3. On **Auto**, a room with its own presence entity follows that entity; other rooms follow the house's presence entity.
4. On a [vacation day](#vacation), a room that is home and has a vacation schedule uses its vacation schedule instead. If vacation takes priority over away, vacation wins over all of the above.

The **Binary sensor "on" means** option applies to the rooms' presence entities as well.

### Vacation

Each thermostat can have a **Vacation** schedule in addition to Home and Away. What a vacation day does depends on **Vacation takes priority over away** under **Settings → Devices & services → Smart Heating Schedule → Configure**:

- **Off** (default), for vacation days at home, for example to heat the bathroom later in the morning on days you don't have to get up early: the vacation schedule replaces only the home schedule. Away still wins, so while you are away the away schedule is used. Rooms without a vacation schedule keep their home schedule on vacation days and get no extra commands.
- **On**, like Tado's holiday mode, for days nobody is home: while vacation is on, rooms with a vacation schedule use it and all other rooms their away schedule, whether anyone is home or not, and also for rooms whose presence is set to Home or Away.

To create one, open a thermostat, choose **Vacation** in the Home | Vacation | Away switch and select **Create vacation schedule**: it starts as a copy of the home schedule, or of the away schedule if vacation takes priority over away. **Remove vacation schedule** at the bottom deletes it again.

The **Vacation** control next to Presence, also available as the entity `select.smart_heating_schedule_vacation_mode`, has three modes:

- **Auto**: follows the vacation entity, chosen under **Settings → Devices & services → Smart Heating Schedule → Configure**:
  - a `binary_sensor` or `input_boolean`: a vacation day while it is `on`
  - a `calendar`: a vacation day while an event is running, e.g. a calendar with your holidays
  - for a sensor that is `on` on workdays, such as the one of the [Workday](https://www.home-assistant.io/integrations/workday/) integration, set **Vacation entity "on" means** to **Workday**. Every day off then counts as a vacation day, weekends and public holidays included, so give the weekend days of the vacation schedule the blocks of the home schedule if they should stay the same. This suits vacation days at home, not vacation taking priority over away.

  Without a vacation entity, Auto never switches to vacation. While the entity is unknown or unavailable, it is not a vacation day.
- **On** / **Off**: forces a vacation day or a normal day.

While vacation does not take priority over away, rooms whose presence is set to **Home** in their room settings use their vacation schedule as well. To keep their home schedule on vacation days, turn off **Vacation also for rooms set to Home** under Configure. Rooms set to **Away** then always use their away schedule.

### Devices with their own built-in schedule

Many thermostats also run a schedule internally. Make sure it doesn't fight this one:

- **Tado**: see [Tado](#tado) below.
- **Netatmo, Honeywell, Ecobee and similar**: commands from Home Assistant are usually temporary holds. Check the device's "hold until" setting, or use a flat schedule in the vendor app.
- **Radiator valves with a local schedule (Z2M/ZHA)**: switch the valve to manual mode or disable its internal schedule.

#### Tado

When Home Assistant sets a temperature, Tado treats it as a **manual change** on top of the schedule in the Tado app. By default Tado ends a manual change according to each room's setting in the Tado app. If that is "until the next time block", Tado goes back to its own app schedule at its own block times, and overrules this schedule until its next block.

Make manual changes last until the next command, in one of these two ways:

- **In Home Assistant (recommended, covers all rooms at once):**
  1. Go to **Settings → Devices & services → Tado**.
  2. Click **Configure** (the gear icon next to your Tado account).
  3. Set the **fallback mode** to **`MANUAL`** ("Don't change until you cancel") and submit. No restart is needed.
- **In the Tado app (per room):** leave the fallback mode in Home Assistant on `TADO_DEFAULT`, which follows the app. Then in the Tado app open **Settings → Rooms & Devices**, pick a room, and set its manual control duration to **until you cancel** (not "until the next automatic change" or a timer). Repeat for every scheduled room. The exact menu names differ a little between app versions.

Afterwards the Tado app shows these rooms as manually controlled. That is expected: this integration is now their schedule, and the schedule in the Tado app is no longer used for them.

The Tado API has a daily request quota. This integration only sends a command when the wanted temperature changes, so it uses very few requests.

## Entities

For each scheduled thermostat (shown on the thermostat's own device page):

| Entity | Description |
| --- | --- |
| `switch.<room>_smart_schedule` | Turns the schedule on or off |
| `select.<room>_presence` | `house` (follow the house), `home` or `away` for this room |
| `sensor.<room>_scheduled_temperature` | The temperature the schedule wants now (unknown during an Off block). Attributes: `profile` (the profile this room uses: `home`, `vacation` or `away`), `block_start`, `block_end`, `next_temperature`, `heating_off`, `pending`, `overridden` (changed by hand), `overridden_until` (when the schedule takes over again; `null` while it holds until restored), `last_error` |

Global entities, on the *Smart Heating Schedule* service device:

| Entity | Description |
| --- | --- |
| `select.smart_heating_schedule_presence_mode` | `auto`, `home` or `away` |
| `select.smart_heating_schedule_vacation_mode` | `auto`, `on` or `off` |
| `sensor.smart_heating_schedule_active_schedule` | `home`, `vacation` or `away`: the house's profile (rooms with their own presence, or without a vacation schedule, can differ). Attributes include `vacation_mode`, `vacation_entity` and `vacation_day` |

Entity IDs follow your Home Assistant language, so they may be translated.

## Actions

```yaml
# Re-apply the current block now, undoing manual changes
action: smart_heating_schedule.resume_schedule
target:
  entity_id: climate.bedroom

# Read a schedule (e.g. to copy it into set_schedule)
action: smart_heating_schedule.get_schedule
data:
  entity_id: climate.bedroom
response_variable: schedule

# Write a schedule
action: smart_heating_schedule.set_schedule
data:
  entity_id: climate.bedroom
  enabled: true
  home:
    days:
      mon:
        - { start: "00:00", temperature: 18 }
        - { start: "07:00", temperature: 20 }
        - { start: "22:00", temperature: 18 }
      tue: [...]
      wed: [...]
      thu: [...]
      fri: [...]
      sat: [...]
      sun: [...]
  # away and vacation look the same; vacation: null removes the vacation schedule
```

Room settings (presence, manual changes, room temperature) are not part of these actions; `set_schedule` keeps them as they are.

All seven days (`mon` to `sun`) are required. Each day is a list of blocks. The first block starts at `00:00`, each block runs until the next one starts (the last one until midnight), starts fall on a 15-minute grid, and `temperature: null` means Off. Temperatures are in your Home Assistant unit system.

## Events

Each time a room switches to another block, the event `smart_heating_schedule_block_started` is fired once the new block was applied (or queued, if the thermostat is unavailable, or held back by a [manual change](#manual-changes)):

| Field | Description |
| --- | --- |
| `entity_id` | The scheduled thermostat |
| `reason` | `transition` (a block boundary was reached) or `presence` (Home/Away or vacation switched) |
| `profile` | `home`, `vacation` or `away` |
| `temperature` | The new block's temperature, `null` for Off |
| `heating_off` | `true` for an Off block |
| `block_start`, `block_end` | Start and end of the block (ISO time, `null` when it never ends) |
| `next_temperature` | The temperature of the following block |
| `overridden` | `true` when the thermostat keeps a manual change, so the block was not sent |

```yaml
triggers:
  - trigger: event
    event_type: smart_heating_schedule_block_started
    event_data:
      entity_id: climate.bedroom
actions:
  - action: notify.notify
    data:
      message: "Bedroom: {{ trigger.event.data.temperature }}° until {{ trigger.event.data.block_end }}"
```

## Storage

Schedules are stored in `.storage/smart_heating_schedule`, so Home Assistant backups include them. If you change the unit system between °C and °F, stored schedules are converted.

## Development

```bash
# Backend
python3 -m venv .venv && .venv/bin/pip install -r requirements_test.txt
.venv/bin/pip install home-assistant-frontend   # version matching homeassistant
.venv/bin/pytest
.venv/bin/ruff check custom_components tests

# Frontend (TypeScript + Lit, bundled into custom_components/.../frontend)
cd frontend && npm ci
npm run lint && npm test && npm run build
```

The built bundle `custom_components/smart_heating_schedule/frontend/smart-heating-schedule-panel.js` is committed, so people installing through the Marketplace or HACS don't need Node. CI fails if it is out of date.

### Translations

The panel's texts are in `frontend/src/translations/<language>.ts`, and the setup screens, entities and actions are in `custom_components/smart_heating_schedule/translations/<language>.json`. English is the source. Every language must have every key with the same `{placeholders}`: the type check and tests on both sides fail otherwise. To add a language, copy `en.ts` and `en.json`, translate them, and register the new file in `frontend/src/localize.ts`. Corrections from native speakers are very welcome.

### Releasing

1. Bump `version` in `custom_components/smart_heating_schedule/manifest.json`.
2. Run `npm run build` in `frontend/` and commit.
3. Create a GitHub release with tag `vX.Y.Z`. The Marketplace and HACS offer the latest releases to users.

The repository is listed in the HACS default catalog ([hacs/default](https://github.com/hacs/default)), which the Marketplace uses too. Keep the *Validate* workflow passing so it stays listed.

## License

MIT

This project is not affiliated with or endorsed by tado GmbH. tado° is a trademark of tado GmbH.
