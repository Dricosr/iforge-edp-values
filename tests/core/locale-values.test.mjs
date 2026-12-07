import { describe, it, expect } from "vitest";
import { createValue, tryCreateValue, formatDisplayValue, formatEditValue, LOCALES } from "../../src/index.mjs";

describe("locale-aware values", () => {
  it("parses a decimal comma for pt-BR", () => {
    const value = createValue({
      value: "10,5",
      valueType: "number",
      quantity: "length",
      unit: "mm",
      locale: LOCALES.PT_BR
    });

    expect(value.internal.value).toBeCloseTo(0.0105, 8);
  });

  it("rejects a decimal comma for en-US", () => {
    const result = tryCreateValue({ value: "10,5", valueType: "number", quantity: "length", unit: "mm" });
    expect(result.ok).toBe(false);
    expect(result.error.code).toBe("invalid_numeric_value");
  });

  it("formats display and edit with a decimal comma", () => {
    const value = createValue({
      value: "10,5",
      valueType: "number",
      quantity: "length",
      unit: "mm",
      locale: LOCALES.PT_BR
    });

    expect(formatDisplayValue(value, { unit: "m", precision: 2, locale: LOCALES.PT_BR })).toBe("0,01 m");
    expect(formatEditValue(value, { unit: "mm", precision: 2, locale: LOCALES.PT_BR })).toBe("10,50");
  });

  it("parses a number with an inline unit and decimal comma", () => {
    const value = createValue({
      value: "2,5 m",
      valueType: "number",
      quantity: "length",
      locale: LOCALES.PT_BR
    });

    expect(value.internal.value).toBe(2.5);
    expect(value.internal.unit).toBe("m");
  });
});
