import { describe, it, expect } from "vitest";
import { tryCreateValue } from "../../src/index.mjs";

describe("tryCreateValue error normalization", () => {
  it("returns a structured error for an unknown quantity", () => {
    const result = tryCreateValue({ value: 1, valueType: "number", quantity: "bogus", unit: "mm" });

    expect(result.ok).toBe(false);
    expect(result.value).toBeNull();
    expect(result.error.code).toBe("invalid_input");
    expect(result.error.message).toContain("Invalid QUANTITY_TYPES");
  });

  it("returns a structured error for an invalid value type", () => {
    const result = tryCreateValue({ value: 1.5, valueType: "integer", quantity: "length", unit: "mm" });

    expect(result.ok).toBe(false);
    expect(result.error.code).toBe("invalid_input");
    expect(result.error.message).toContain("Invalid VALUE_TYPES");
  });

  it("keeps returning unit-specific errors", () => {
    const result = tryCreateValue({ value: 1, valueType: "number", quantity: "length", unit: "ft" });
    expect(result.ok).toBe(true);

    const unsupported = tryCreateValue({ value: 1, valueType: "number", quantity: "length", unit: "xyz" });
    expect(unsupported.ok).toBe(false);
    expect(unsupported.error.code).toBe("unknown_input_unit");
  });
});
