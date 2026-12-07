import { createValue } from "../create-value.mjs";
import { unitConverter } from "../convert-value.mjs";

const requireSameQuantity = (a, b) => {
  const quantity = a?.quantity ?? b?.quantity;
  if (!quantity || a.quantity !== b.quantity) {
    throw new TypeError("Values must share the same quantity for this operation.");
  }
  return quantity;
};

const requireNumeric = (value) => {
  if (typeof value?.internal?.value !== "number" || !Number.isFinite(value.internal.value)) {
    throw new TypeError("A finite numeric internal value is required.");
  }
};

const convertToReferenceUnit = (value, reference) => {
  requireNumeric(value);
  const fromUnit = value.internal.unit;
  const toUnit = reference.internal.unit;
  return unitConverter.convert({
    value: value.internal.value,
    fromUnit,
    toUnit
  });
};

const resultValue = (reference, numericValue, output) => createValue({
  value: numericValue,
  valueType: reference.valueType,
  quantity: reference.quantity,
  unit: reference.internal.unit,
  output: output ?? reference.input.output
});

export const addValues = (a, b) => {
  requireSameQuantity(a, b);
  requireNumeric(a);
  return resultValue(a, a.internal.value + convertToReferenceUnit(b, a));
};

export const subtractValues = (a, b) => {
  requireSameQuantity(a, b);
  requireNumeric(a);
  return resultValue(a, a.internal.value - convertToReferenceUnit(b, a));
};

export const multiplyValues = (value, scalar) => {
  requireNumeric(value);
  if (typeof scalar !== "number" || !Number.isFinite(scalar)) {
    throw new TypeError("The scalar must be a finite number.");
  }
  return resultValue(value, value.internal.value * scalar);
};

export const divideValues = (value, scalar) => {
  requireNumeric(value);
  if (typeof scalar !== "number" || !Number.isFinite(scalar) || scalar === 0) {
    throw new TypeError("The scalar must be a finite non-zero number.");
  }
  return resultValue(value, value.internal.value / scalar);
};

export const compareValues = (a, b) => {
  requireSameQuantity(a, b);
  requireNumeric(a);
  const left = a.internal.value;
  const right = convertToReferenceUnit(b, a);
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
};

export const aggregateValues = (values, { operation = "sum", output } = {}) => {
  if (!Array.isArray(values) || values.length === 0) {
    throw new TypeError("At least one value is required for aggregation.");
  }

  const reference = values[0];
  for (const value of values) {
    requireSameQuantity(reference, value);
    requireNumeric(value);
  }

  const converted = values.map(value => convertToReferenceUnit(value, reference));
  let result;

  switch (operation) {
    case "sum":
      result = converted.reduce((total, value) => total + value, 0);
      break;
    case "min":
      result = Math.min(...converted);
      break;
    case "max":
      result = Math.max(...converted);
      break;
    case "average":
      result = converted.reduce((total, value) => total + value, 0) / converted.length;
      break;
    default:
      throw new TypeError(`Unsupported aggregation operation: ${operation}`);
  }

  return resultValue(reference, result, output);
};

export class ArithmeticValueService {
  add(a, b) { return addValues(a, b); }
  subtract(a, b) { return subtractValues(a, b); }
  multiply(value, scalar) { return multiplyValues(value, scalar); }
  divide(value, scalar) { return divideValues(value, scalar); }
  compare(a, b) { return compareValues(a, b); }
  aggregate(values, options) { return aggregateValues(values, options); }
}

export const arithmeticValueService = new ArithmeticValueService();
