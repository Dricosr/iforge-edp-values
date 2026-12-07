import { describe, it, expect } from "vitest";
import { createValue, toStorageValue, fromStorageValue, STORAGE_SCHEMA_VERSION } from "../../src/index.mjs";

describe("storage DTO", () => {
  it("serializes internal and source values with a schema version", () => {
    const value = createValue({ value: 2002, valueType: "number", quantity: "length", unit: "mm" });
    const storage = toStorageValue(value, { libraryVersion: "0.5.0" });

    expect(storage.schemaVersion).toBe(STORAGE_SCHEMA_VERSION);
    expect(storage.libraryVersion).toBe("0.5.0");
    expect(storage.internal).toEqual({ value: 2.002, unit: "m" });
    expect(storage.source).toEqual({ value: 2002, unit: "mm" });
  });

  it("round-trips a value with its original input", () => {
    const original = createValue({
      value: 10,
      valueType: "number",
      quantity: "length",
      unit: "ft",
      output: { id: "out", unit: "m", precision: 3 }
    });
    const storage = toStorageValue(original, { libraryVersion: "0.5.0" });
    const restored = fromStorageValue(storage, { output: { id: "out", unit: "m", precision: 3 } });

    expect(restored.internal.value).toBeCloseTo(3.048, 8);
    expect(restored.internal.unit).toBe("m");
    expect(restored.input.value).toBe(10);
    expect(restored.input.unit).toBe("ft");
    expect(restored.input.formatForDisplay()).toBe("3.048 m");
  });

  it("round-trips a value without quantity metadata", () => {
    const original = createValue({ value: 12.5, valueType: "number", quantity: "length", unit: "mm" });
    const restored = fromStorageValue(toStorageValue(original));

    expect(restored.internal.value).toBeCloseTo(0.0125, 8);
    expect(restored.internal.unit).toBe("m");
  });

  it("rejects an unsupported schema version", () => {
    expect(() => fromStorageValue({ schemaVersion: 99, internal: { value: 1, unit: "m" } }))
      .toThrow("Unsupported storage schema version");
  });
});
