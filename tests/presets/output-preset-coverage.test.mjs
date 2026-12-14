import { describe, it, expect } from "vitest";
import {
  QUANTITY_PROFILES,
  outputPresetCatalog,
  createValue,
  createValuePreview,
  PARAMETER_SAMPLES
} from "../../src/index.mjs";

describe("output preset coverage and consistency", () => {
  it("offers at least one valid preset for every supported unit", () => {
    for (const profile of Object.values(QUANTITY_PROFILES)) {
      const quantity = profile.getQuantityType();
      const supportedUnits = profile.getSupportedUnits();
      const presets = outputPresetCatalog.listByQuantity(quantity);
      const presetUnits = new Set(presets.map(preset => preset.unit));

      expect(presets.filter(preset => !supportedUnits.includes(preset.unit)), quantity).toEqual([]);
      expect(supportedUnits.filter(unit => !presetUnits.has(unit)), quantity).toEqual([]);
    }
  });

  it("formats every numeric preset without conversion or metadata errors", () => {
    for (const profile of Object.values(QUANTITY_PROFILES)) {
      const quantity = profile.getQuantityType();
      const internalUnit = profile.getInternalUnit();
      if (!internalUnit) continue;

      for (const preset of outputPresetCatalog.listByQuantity(quantity)) {
        const value = createValue({
          value: 1,
          valueType: "number",
          quantity,
          unit: internalUnit,
          output: { id: `audit-${preset.id}`, presetId: preset.id }
        });
        const display = value.input.formatForDisplay();

        expect(display, preset.id).not.toContain("NaN");
        expect(display, preset.id).not.toContain("Infinity");
        expect(display.length, preset.id).toBeGreaterThan(0);
        expect(preset.precision, preset.id).toBeGreaterThanOrEqual(0);
        expect(preset.precision, preset.id).toBeLessThanOrEqual(6);
      }
    }
  });

  it("formats the duct-air sample in the three fundamental velocity units", () => {
    const parameter = PARAMETER_SAMPLES["velocity:duct-air"];
    const cases = [
      { presetId: "velocity:meter-per-second", display: "4.500 m/s" },
      { presetId: "velocity:kilometer-per-hour", display: "16.200 km/h" },
      { presetId: "velocity:foot-per-second", display: "14.764 ft/s" }
    ];

    for (const testCase of cases) {
      const preview = createValuePreview({
        parameter,
        output: { presetId: testCase.presetId }
      });
      expect(preview.previews.display, testCase.presetId).toBe(testCase.display);
    }
  });
});
