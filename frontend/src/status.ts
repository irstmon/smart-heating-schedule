import { formatIsoTime } from "./format";
import type { Localize } from "./localize";
import { formatTemperature } from "./temperature";
import type { HassEntity, PanelState, Profile, Room } from "./types";

export interface StatusText {
  text: string;
  error: boolean;
}

/** A one line description of what the schedule is doing, e.g. "20.0° until 22:00". */
export const roomStatusText = (
  room: Room,
  localize: Localize,
  options: { unit: string; step: number; h12: boolean; language: string; timeZone?: string },
): StatusText => {
  const { status } = room;
  if (!room.enabled) return { text: localize("status.disabled"), error: false };
  if (status.last_error) return { text: localize("status.error", { error: status.last_error }), error: true };
  if (status.pending) return { text: localize("status.pending"), error: false };
  const temperature =
    status.temperature === null
      ? null
      : formatTemperature(status.temperature, options.unit, options.step, false, options.language);
  if (!status.end) {
    return temperature === null
      ? { text: localize("status.constant_off"), error: false }
      : { text: localize("status.constant", { temperature }), error: false };
  }
  const time = formatIsoTime(status.end, options.h12, options.timeZone);
  return temperature === null
    ? { text: localize("status.off_until", { time }), error: false }
    : { text: localize("status.until", { temperature, time }), error: false };
};

/**
 * What a manual change did, e.g. "Thermostat: 23.0°, schedule: 20.0°. The
 * schedule takes over again at 22:00."
 */
export const manualChangeText = (
  room: Room,
  stateObj: HassEntity | undefined,
  localize: Localize,
  options: { unit: string; step: number; h12: boolean; language: string; timeZone?: string },
): string => {
  const { status } = room;
  const format = (value: number | null) =>
    value === null
      ? localize("room.off")
      : formatTemperature(value, options.unit, options.step, false, options.language);
  const parts: string[] = [];
  const attrs = stateObj?.attributes ?? {};
  const target = attrs.temperature ?? attrs.target_temp_low;
  const actual = stateObj?.state === "off" ? null : typeof target === "number" ? target : undefined;
  if (actual !== undefined) {
    parts.push(
      localize("room.overridden_actual", {
        actual: format(actual),
        scheduled: format(status.temperature),
      }),
    );
  }
  if (status.overridden_until) {
    parts.push(
      localize("room.overridden_until", {
        time: formatIsoTime(status.overridden_until, options.h12, options.timeZone),
      }),
    );
  } else {
    parts.push(localize(room.manual_change === "hold" ? "room.overridden_restore" : "room.overridden_hold"));
  }
  return parts.join(" ");
};

/**
 * The profile a room following the house uses: on a vacation day, rooms
 * without a vacation schedule use home, or away when vacation takes priority
 * over away.
 */
export const houseProfileFor = (state: PanelState, room: Room): Profile => {
  const profile = state.presence.profile;
  if (profile !== "vacation" || room.vacation) return profile;
  return state.vacation.over_away ? "away" : "home";
};
