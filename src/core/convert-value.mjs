import { unit } from "./mathjs-api.mjs";
import { UNIT_TOKENS } from "../constants/unit-token-catalog.mjs";

export class UnitConverter {
  convert({ value, fromUnit, toUnit }) {
    if (!fromUnit || !toUnit || fromUnit === toUnit) {
      return value;
    }

    if (fromUnit === UNIT_TOKENS.PERCENT && toUnit === UNIT_TOKENS.FIXED_NOTATION) {
      return value / 100;
    }

    if (fromUnit === UNIT_TOKENS.FIXED_NOTATION && toUnit === UNIT_TOKENS.PERCENT) {
      return value * 100;
    }

    return unit(value, fromUnit).toNumber(toUnit);
  }

  isKnownUnit(unitName) {
    if (!unitName) {
      return false;
    }

    try {
      unit(1, unitName);
      return true;
    } catch {
      return false;
    }
  }
}

export const unitConverter = new UnitConverter();

export const convertValue = (options) => unitConverter.convert(options);