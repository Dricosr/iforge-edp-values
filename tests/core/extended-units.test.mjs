import { describe, it, expect } from "vitest";
import { createValue, formatDisplayValue } from "../../src/index.mjs";

describe("extended unit coverage", () => {
  const cases = [
    { quantity: "length", value: 10, unit: "ft", expected: 3.048 },
    { quantity: "area", value: 100, unit: "ft^2", expected: 9.290304 },
    { quantity: "volume", value: 1000, unit: "ft^3", expected: 28.316846592 },
    { quantity: "area", value: 1000000, unit: "mm^2", expected: 1 },
    { quantity: "volume", value: 1000, unit: "mL", expected: 0.001 },
    { quantity: "volume", value: 1000000000, unit: "mm^3", expected: 1 },
    { quantity: "mass", value: 1000, unit: "g", expected: 1 },
    { quantity: "mass", value: 10, unit: "lb", expected: 4.5359237 },
    { quantity: "force", value: 2, unit: "lbf", expected: 8.896443230521 },
    { quantity: "pressure", value: 2, unit: "psi", expected: 13789.51458552918 },
    { quantity: "time", value: 1, unit: "day", expected: 86400 },
    { quantity: "time", value: 1, unit: "week", expected: 604800 }
  ];

  for (const testCase of cases) {
    it(`normalizes ${testCase.value} ${testCase.unit} for ${testCase.quantity}`, () => {
      const value = createValue({
        value: testCase.value,
        valueType: "number",
        quantity: testCase.quantity,
        unit: testCase.unit
      });

      expect(value.internal.value).toBeCloseTo(testCase.expected, 6);
      expect(value.internal.unit).toBeTruthy();
    });
  }

  it("formats length in feet", () => {
    const value = createValue({ value: 3.048, valueType: "number", quantity: "length", unit: "m" });
    expect(formatDisplayValue(value, { unit: "ft", precision: 2 })).toBe("10.00 ft");
  });
});
