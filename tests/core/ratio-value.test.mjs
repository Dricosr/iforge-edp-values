import { describe, it, expect } from "vitest";
import { createValue, formatDisplayValue, formatEditValue } from "../../src/index.mjs";

describe("ratio normalization and output", () => {
  it("normalizes fixed input to internal percent", () => {
    const value = createValue({ value: 0.5, valueType: "number", quantity: "ratio", unit: "fixed" });

    expect(value.internal).toEqual({ value: 50, unit: "percent" });
  });

  it("converts percent to fixed without throwing", () => {
    const value = createValue({ value: 50, valueType: "number", quantity: "ratio", unit: "percent" });

    expect(formatDisplayValue(value, { unit: "fixed", precision: 2 })).toBe("0.50");
    expect(formatEditValue(value, { unit: "fixed", precision: 2 })).toBe("0.50");
  });

  it("converts fixed to percent for display", () => {
    const value = createValue({ value: 0.5, valueType: "number", quantity: "ratio", unit: "fixed" });

    expect(formatDisplayValue(value, { unit: "percent", precision: 1 })).toBe("50.0 percent");
  });
});
