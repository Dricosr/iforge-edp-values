import { UNIT_TOKENS } from "../../constants/unit-token-catalog.mjs";
import { QUANTITY_TYPES } from "../../constants/quantity-types.mjs";
import { QuantityProfile } from "./quantity-profile.mjs";

/**
 * Ratio values are stored internally as percentages. A dimensionless fixed
 * input (0.5) is converted to percent (50); percent output converts back.
 */
export class RatioQuantityProfile extends QuantityProfile {
  constructor() {
    super({
      quantityType: QUANTITY_TYPES.RATIO,
      internalUnit: UNIT_TOKENS.PERCENT,
      supportedUnits: [UNIT_TOKENS.PERCENT, UNIT_TOKENS.FIXED_NOTATION]
    });
  }

  normalizeNumericValue(value, inputUnit, converter, resolutionApplier) {
    if (inputUnit === UNIT_TOKENS.FIXED_NOTATION) {
      return {
        value: this.stabilizeNumericValue(value * 100),
        unit: this.getInternalUnit()
      };
    }

    return super.normalizeNumericValue(value, inputUnit, converter, resolutionApplier);
  }
}
