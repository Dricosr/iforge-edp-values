import { describe, it, expect } from "vitest";
import { createValue, formatDisplayValue, buildOutput, createValuePreview, PARAMETER_SAMPLES } from "../../src/index.mjs";

describe("plain output configuration", () => {
  it("uses unit and precision from a plain output object", () => {
    const value = createValue({
      value: 2002,
      valueType: "number",
      quantity: "length",
      unit: "mm",
      output: { id: "beam-1", unit: "m", precision: 3 }
    });

    expect(value.internal.value).toBe(2.002);
    expect(formatDisplayValue(value)).toBe("2.002 m");
  });

  it("resolves a preset id from a plain output object", () => {
    const value = createValue({
      value: 2002,
      valueType: "number",
      quantity: "length",
      unit: "mm",
      output: { presetId: "length:annotation-meter" }
    });

    expect(formatDisplayValue(value)).toBe("2.002 m");
  });

  it("keeps boolean labels supplied by a plain output object", () => {
    const value = createValue({
      value: "Yes",
      valueType: "boolean",
      quantity: "bool",
      unit: "bool",
      output: { id: "status", unit: "bool", booleanLabels: { "0": "Closed", "1": "Open" } }
    });

    expect(formatDisplayValue(value)).toBe("Open");
  });

  it("builds the same result as the OutputBuilder", () => {
    const built = buildOutput({ presetId: "length:diameter-ft" });
    const preview = createValuePreview({
      parameter: PARAMETER_SAMPLES["length:diameter-ft"],
      output: { presetId: "length:diameter-ft" }
    });

    expect(built.output.unit).toBe("ft");
    expect(preview.previews.display).toBe("⌀ 12.000 ft");
  });
});
