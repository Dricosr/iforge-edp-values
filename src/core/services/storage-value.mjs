import { createValue } from "../create-value.mjs";

export const STORAGE_SCHEMA_VERSION = 1;

/**
 * Serializes an EDP value into a neutral, versioned storage DTO. The internal
 * SI value is the computation source; the source fields preserve the original
 * user/exporter input for display and audit.
 */
export const toStorageValue = (value, { libraryVersion = null } = {}) => {
  if (!value?.internal || !value?.input) {
    throw new TypeError("A structured EDP value is required for storage.");
  }

  return Object.freeze({
    schemaVersion: STORAGE_SCHEMA_VERSION,
    libraryVersion,
    valueType: value.valueType,
    quantity: value.quantity ?? null,
    internal: Object.freeze({
      value: value.internal.value,
      unit: value.internal.unit ?? null
    }),
    source: Object.freeze({
      value: value.input.value,
      unit: value.input.unit ?? null
    }),
    formulaHasEmbeddedUnits: value.input.formulaHasEmbeddedUnits === true
  });
};

/**
 * Rebuilds an EDP value from a neutral storage DTO. The original source input
 * is preferred so formatting keeps the original unit; internal normalization is
 * deterministic and returns the same SI value.
 */
export const fromStorageValue = (storage, { output } = {}) => {
  if (!storage || storage.schemaVersion !== STORAGE_SCHEMA_VERSION) {
    throw new TypeError(`Unsupported storage schema version: ${storage?.schemaVersion}`);
  }
  if (!storage.internal || storage.internal.value === undefined) {
    throw new TypeError("Storage DTO is missing the internal value.");
  }

  const source = storage.source ?? {};
  const sourceValue = source.value ?? storage.internal.value;
  const sourceUnit = source.unit ?? storage.internal.unit ?? undefined;

  return createValue({
    value: sourceValue,
    valueType: storage.valueType,
    quantity: storage.quantity ?? undefined,
    unit: sourceUnit,
    output
  });
};

export class StorageValueService {
  toStorage(value, options) {
    return toStorageValue(value, options);
  }

  fromStorage(storage, options) {
    return fromStorageValue(storage, options);
  }
}

export const storageValueService = new StorageValueService();
