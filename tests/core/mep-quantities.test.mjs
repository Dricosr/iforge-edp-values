import { describe, it, expect } from "vitest";
import { createValue, formatDisplayValue, PARAMETER_SAMPLES, createValuePreview, OUTPUT_PRESETS } from "../../src/index.mjs";

describe("MEP quantity profiles", () => {
  const cases = [
    { quantity: "power", value: 7500, unit: "W", internalUnit: "W", expected: 7500, displayUnit: "kW", display: "7.500 kW" },
    { quantity: "energy", value: 2, unit: "kWh", internalUnit: "J", expected: 7200000, displayUnit: "kWh", display: "2.000 kWh" },
    { quantity: "flow", value: 3600, unit: "m^3/h", internalUnit: "m^3/s", expected: 1, displayUnit: "m^3/s", display: "1.000 m^3/s" },
    { quantity: "velocity", value: 36, unit: "km/h", internalUnit: "m/s", expected: 10, displayUnit: "km/h", display: "36.000 km/h" },
    { quantity: "density", value: 999.8, unit: "kg/m^3", internalUnit: "kg/m^3", expected: 999.8, displayUnit: "kg/m^3", display: "999.800 kg/m^3" },
    { quantity: "torque", value: 0.12, unit: "kN*m", internalUnit: "N*m", expected: 120, displayUnit: "kN*m", display: "0.120 kN*m" },
    { quantity: "frequency", value: 16, unit: "MHz", internalUnit: "Hz", expected: 16000000, displayUnit: "MHz", display: "16.000 MHz" },
    { quantity: "voltage", value: 13.8, unit: "kV", internalUnit: "V", expected: 13800, displayUnit: "kV", display: "13.800 kV" },
    { quantity: "current", value: 12, unit: "mA", internalUnit: "A", expected: 0.012, displayUnit: "mA", display: "12.000 mA" },
    { quantity: "resistance", value: 2.2, unit: "kohm", internalUnit: "ohm", expected: 2200, displayUnit: "kohm", display: "2.200 kohm" }
  ];

  for (const testCase of cases) {
    it(`normalizes and formats ${testCase.quantity}`, () => {
      const value = createValue({
        value: testCase.value,
        valueType: "number",
        quantity: testCase.quantity,
        unit: testCase.unit
      });

      expect(value.internal.unit).toBe(testCase.internalUnit);
      expect(value.internal.value).toBeCloseTo(testCase.expected, 6);
      expect(formatDisplayValue(value, { unit: testCase.displayUnit, precision: 3 })).toBe(testCase.display);
    });
  }

  it("includes MEP samples and presets", () => {
    const preview = createValuePreview({
      parameter: PARAMETER_SAMPLES["power:fan-motor"],
      output: { presetId: "power:kilowatt" }
    });

    expect(preview.previews.display).toBe("7.500 kW");
    expect(OUTPUT_PRESETS["flow:liter-per-second"].unit).toBe("L/s");
  });
});
