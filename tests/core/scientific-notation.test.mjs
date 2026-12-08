import { describe, it, expect } from "vitest";
import { createValue, parseNumber } from "../../src/index.mjs";

describe("scientific notation", () => {
  it("parses a plain scientific number", () => {
    expect(parseNumber("4.3856118736584905e-14")).toBe(4.3856118736584905e-14);
  });

  it("parses a scientific number with an inline unit", () => {
    const value = createValue({ value: "4.3856118736584905e-4 m", valueType: "number", quantity: "length" });
    expect(value.internal.value).toBeCloseTo(0.000439, 6);
    expect(value.internal.unit).toBe("m");
  });

  it("parses a scientific number with an exponent sign", () => {
    const value = createValue({ value: "1.25E+3 mm", valueType: "number", quantity: "length" });
    expect(value.internal.value).toBe(1.25);
  });
});
