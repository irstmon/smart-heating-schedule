import { describe, expect, it } from "vitest";

import { localizer } from "../src/localize";
import { houseProfileFor, manualChangeText } from "../src/status";
import type { HassEntity, PanelState, Room, WeekSchedule } from "../src/types";

const week = { days: {} } as unknown as WeekSchedule;
const options = { unit: "°C", step: 0.5, h12: false, language: "en", timeZone: "Europe/Berlin" };
const localize = localizer("en");

const room = (
  temperature: number | null,
  end: string | null,
  manual: Pick<Room, "manual_change"> & { until?: string | null } = { manual_change: "next_block" },
): Room => ({
  entity_id: "climate.bedroom",
  enabled: true,
  home: week,
  away: week,
  vacation: null,
  presence: "house",
  presence_entity: null,
  manual_change: manual.manual_change,
  manual_duration: 120,
  temperature_sensor: null,
  status: {
    profile: "home",
    temperature,
    start: null,
    end,
    next_temperature: null,
    pending: false,
    overridden: true,
    overridden_until: manual.until === undefined ? end : manual.until,
    last_error: null,
  },
});

const thermostat = (state: string, attributes: Record<string, any>) =>
  ({ entity_id: "climate.bedroom", state, attributes }) as HassEntity;

describe("manual change text", () => {
  it("shows the thermostat and schedule temperature and when the schedule takes over", () => {
    expect(
      manualChangeText(
        room(20, "2026-10-26T21:00:00Z"),
        thermostat("heat", { temperature: 23 }),
        localize,
        options,
      ),
    ).toBe("Thermostat: 23.0°, schedule: 20.0°. The schedule takes over again at 22:00.");
  });

  it("names Off on either side", () => {
    expect(
      manualChangeText(room(null, null), thermostat("heat", { temperature: 21 }), localize, options),
    ).toBe("Thermostat: 21.0°, schedule: Off. It holds until the schedule changes.");
    expect(
      manualChangeText(room(20, null), thermostat("off", { temperature: 21 }), localize, options),
    ).toBe("Thermostat: Off, schedule: 20.0°. It holds until the schedule changes.");
  });

  it("says when a timed manual change ends", () => {
    expect(
      manualChangeText(
        room(20, "2026-10-26T21:00:00Z", { manual_change: "timer", until: "2026-10-26T23:30:00Z" }),
        thermostat("heat", { temperature: 23 }),
        localize,
        options,
      ),
    ).toBe("Thermostat: 23.0°, schedule: 20.0°. The schedule takes over again at 00:30.");
  });

  it("says a held manual change lasts until the schedule is restored", () => {
    expect(
      manualChangeText(
        room(20, "2026-10-26T21:00:00Z", { manual_change: "hold", until: null }),
        thermostat("heat", { temperature: 23 }),
        localize,
        options,
      ),
    ).toBe("Thermostat: 23.0°, schedule: 20.0°. It holds until you restore the schedule.");
  });

  it("uses the low setpoint of a range thermostat and skips unknown setpoints", () => {
    expect(
      manualChangeText(room(20, null), thermostat("heat_cool", { target_temp_low: 19 }), localize, options),
    ).toBe("Thermostat: 19.0°, schedule: 20.0°. It holds until the schedule changes.");
    expect(manualChangeText(room(20, null), undefined, localize, options)).toBe(
      "It holds until the schedule changes.",
    );
  });
});

describe("house profile for a room", () => {
  const state = (profile: "home" | "vacation" | "away", over_away: boolean) =>
    ({
      presence: { profile },
      vacation: { over_away },
    }) as unknown as PanelState;
  const withVacation = { ...room(20, null), vacation: week };

  it("is the house's profile for rooms with a vacation schedule", () => {
    expect(houseProfileFor(state("vacation", false), withVacation)).toBe("vacation");
    expect(houseProfileFor(state("away", false), withVacation)).toBe("away");
  });

  it("is home or away on vacation days for rooms without one", () => {
    expect(houseProfileFor(state("vacation", false), room(20, null))).toBe("home");
    expect(houseProfileFor(state("vacation", true), room(20, null))).toBe("away");
  });
});
