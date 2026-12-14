# Changelog

## 0.3.0 (2026-12-14)

### New

- **Room settings**: a gear button on each room's page opens the new per-room settings below. Changes are saved right away.
- **Presence per room**: a room can follow the house (default), or always use its Home or Away schedule, also with the new entity `select.<room>_presence`. A room can also have its own presence entity, used while the house is on Auto: a home office can follow one person while the rest of the house follows `zone.home`. The house's manual Home/Away still applies to every room that follows the house. Thanks @Nedial (#9).
- **Manual changes per room**: choose how long a change on the thermostat lasts: until the next time block (default, as before), for a set time (30 minutes to 12 hours, also across blocks, like Tado's timer), or until you restore the schedule. Held changes and timers survive restarts. The sensor gets an `overridden_until` attribute and the `block_started` event an `overridden` field. Thanks @Nedial (#10).
- **Room temperature from a sensor**: the overview can show the temperature of any temperature sensor instead of the thermostat's own reading. The thermostat still heats according to its own sensor. Thanks @manuelkue (#8).
- **Reorder thermostats**: a Reorder button on the overview to drag the rooms into the order you want, or move them with the arrow buttons. Thanks @sjoerd-creator (#1).
- The room page opens on the schedule (Home or Away) the room uses now.

## 0.2.0 (2026-12-01)

### New

- **Every day / By day**: a switch on the room page to edit one 24-hour schedule for the whole week instead of seven separate days. A room opens in Every day when all its days are the same. Switching to Every day while the days differ asks before today's schedule replaces the other days. Thanks @martin05mlg (#2).
- **Binary sensor "on" means Home or Away**: a new option for a `binary_sensor` or `input_boolean` used as presence entity, so a vacation switch that is on while you're away works. The default (on = home) is unchanged. Thanks @irstmon (#4).
- **Leave thermostat presets**: a new option, off by default, that switches an active preset (such as `comfort` or `eco`) to `none` before each scheduled temperature, for thermostats like `generic_thermostat` that otherwise keep or restore the preset's own temperature. Thermostats without a `none` preset only switch from `away` to `home`. While the option is on, a preset chosen on the thermostat counts as a manual change. Thanks @irstmon (#6).
- **Event `smart_heating_schedule_block_started`**: fired when a room switches to another block, at a block boundary or when Home/Away switches, with the new temperature, start, end and next temperature. See [Events](README.md#events). Thanks @irstmon (#6).
- **Manual change banner**: a thermostat changed by hand is marked in orange on the overview and the room page, with its own setpoint next to the scheduled one and the time the schedule takes over again. Thanks @irstmon (#6).

### Fixed

- A room could keep showing "Waiting for the thermostat" and never get its block when the thermostat came back, if the wanted block had changed back to the one applied last while the thermostat was unavailable (for example presence unknown at startup, then away again). Manual changes on that thermostat weren't detected either until the next block. Thanks @irstmon (#5).

## 0.1.0 (2026-10-28)

First release: weekly Home and Away heating schedules for any `climate` entity, edited on a timeline in a sidebar panel, with automatic Home/Away from presence, Restore schedule after manual changes, °C and °F, 11 languages, entities, actions and a repair flow.
