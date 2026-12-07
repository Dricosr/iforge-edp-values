import { describe, it, expect } from "vitest";
import { createValue, addValues, subtractValues, multiplyValues, divideValues, compareValues, aggregateValues } from "../../src/index.mjs";

const length = (value, unit) => createValue({ value, valueType: "number", quantity: "length", unit });

describe("arithmetic values", () => {
  it("adds values after converting to the reference unit", () => {
    const result = addValues(length(1, "m"), length(500, "mm"));
    expect(result.internal.value).toBe(1.5);
    expect(result.internal.unit).toBe("m");
  });

  it("subtracts values with unit conversion", () => {
    const result = subtractValues(length(2, "m"), length(500, "mm"));
    expect(result.internal.value).toBe(1.5);
  });

  it("multiplies and divides by a scalar", () => {
    expect(multiplyValues(length(2, "m"), 3).internal.value).toBe(6);
    expect(divideValues(length(6, "m"), 3).internal.value).toBe(2);
  });

  it("compares values using normalized units", () => {
    expect(compareValues(length(1, "m"), length(500, "mm"))).toBe(1);
    expect(compareValues(length(1000, "mm"), length(1, "m"))).toBe(0);
    expect(compareValues(length(1, "m"), length(2, "m"))).toBe(-1);
  });

  it("aggregates sum, min, max and average", () => {
    const values = [length(1, "m"), length(500, "mm"), length(2, "m")];

    expect(aggregateValues(values, { operation: "sum" }).internal.value).toBe(3.5);
    expect(aggregateValues(values, { operation: "min" }).internal.value).toBe(0.5);
    expect(aggregateValues(values, { operation: "max" }).internal.value).toBe(2);
    expect(aggregateValues(values, { operation: "average" }).internal.value).toBeCloseTo(1.166667, 6);
  });

  it("rejects operations across different quantities", () => {
    expect(() => addValues(length(1, "m"), createValue({ value: 1, valueType: "number", quantity: "mass", unit: "kg" })))
      .toThrow("Values must share the same quantity");
  });

  it("rejects division by zero", () => {
    expect(() => divideValues(length(1, "m"), 0)).toThrow("finite non-zero");
  });
});
