import { describe, it, expect } from "vitest";
import { parseFormula, BASE_VALUES } from "../../src/index.mjs";

describe("formula limits", () => {
  it("accepts a normal numeric formula", () => {
    expect(parseFormula("=2500 - 150")).toBe(2350);
  });

  it("rejects formulas above the length limit", () => {
    const expression = `=${"1 + ".repeat(BASE_VALUES.MAX_FORMULA_LENGTH)}1`;
    expect(() => parseFormula(expression)).toThrow("exceeds");
  });

  it("rejects forbidden functions", () => {
    expect(() => parseFormula("=evaluate('1 + 1')")).toThrow("not allowed");
    expect(() => parseFormula("=createUnit('foo')")).toThrow("not allowed");
    expect(() => parseFormula("=range(1, 100)")).toThrow("not allowed");
  });
});
