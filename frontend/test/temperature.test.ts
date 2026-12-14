import { describe, expect, it } from "vitest";

import { formatDuration } from "../src/format";
import { convertTemperature, roomTemperature } from "../src/temperature";
import type { HassEntity } from "../src/types";

const entity = (entity_id: string, state: string, attributes: Record<string, any> = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
});

describe("room temperature", () => {
  const states = {
    "climate.office": entity("climate.office", "heat", { current_temperature: 19.5 }),
    "sensor.office": entity("sensor.office", "21.25", { unit_of_measurement: "°C" }),
    "sensor.office_f": entity("sensor.office_f", "68", { unit_of_measurement: "°F" }),
    "sensor.broken": entity("sensor.broken", "unavailable"),
  };

  it("uses the thermostat without a sensor", () => {
    expect(roomTemperature(states, { entity_id: "climate.office", temperature_sensor: null }, "°C")).toBe(19.5);
    expect(roomTemperature(states, { entity_id: "climate.gone", temperature_sensor: null }, "°C")).toBeNull();
  });

  it("uses the sensor, converted to the panel's unit", () => {
    const room = (sensor: string) => ({ entity_id: "climate.office", temperature_sensor: sensor });
    expect(roomTemperature(states, room("sensor.office"), "°C")).toBe(21.25);
    expect(roomTemperature(states, room("sensor.office_f"), "°C")).toBe(20);
    expect(roomTemperature(states, room("sensor.office"), "°F")).toBeCloseTo(70.25);
  });

  it("does not fall back to the thermostat when the sensor is unknown", () => {
    expect(roomTemperature(states, { entity_id: "climate.office", temperature_sensor: "sensor.broken" }, "°C")).toBeNull();
    expect(roomTemperature(states, { entity_id: "climate.office", temperature_sensor: "sensor.gone" }, "°C")).toBeNull();
  });

  it("leaves other units alone", () => {
    expect(convertTemperature(300, "K", "°C")).toBe(300);
    expect(convertTemperature(20, undefined, "°F")).toBe(20);
  });
});

describe("manual change durations", () => {
  it("are minutes below an hour and hours from an hour", () => {
    expect(formatDuration(30, "en")).toBe("30 minutes");
    expect(formatDuration(90, "en")).toBe("1.5 hours");
    expect(formatDuration(120, "de")).toBe("2 Stunden");
  });
});
