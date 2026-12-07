import { UNIT_TOKENS } from "../../constants/unit-token-catalog.mjs";
import { QUANTITY_TYPES } from "../../constants/quantity-types.mjs";
import { SimpleQuantityProfile } from "./simple-quantity-profile.mjs";

/**
 * MEP and industrial quantity profiles. These quantities share the same
 * normalize/format behavior and only need their internal unit and allowlist.
 */
export const MEP_QUANTITY_PROFILES = Object.freeze({
  [QUANTITY_TYPES.POWER]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.POWER,
    internalUnit: UNIT_TOKENS.WATT,
    supportedUnits: [UNIT_TOKENS.WATT, UNIT_TOKENS.KILOWATT]
  }),
  [QUANTITY_TYPES.ENERGY]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.ENERGY,
    internalUnit: UNIT_TOKENS.JOULE,
    supportedUnits: [UNIT_TOKENS.JOULE, UNIT_TOKENS.KILOJOULE, UNIT_TOKENS.WATT_HOUR, UNIT_TOKENS.KILOWATT_HOUR]
  }),
  [QUANTITY_TYPES.FLOW]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.FLOW,
    internalUnit: UNIT_TOKENS.CUBIC_METER_PER_SECOND,
    supportedUnits: [UNIT_TOKENS.CUBIC_METER_PER_SECOND, UNIT_TOKENS.CUBIC_METER_PER_HOUR, UNIT_TOKENS.LITER_PER_SECOND]
  }),
  [QUANTITY_TYPES.VELOCITY]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.VELOCITY,
    internalUnit: UNIT_TOKENS.METER_PER_SECOND,
    supportedUnits: [UNIT_TOKENS.METER_PER_SECOND, UNIT_TOKENS.KILOMETER_PER_HOUR, UNIT_TOKENS.FOOT_PER_SECOND]
  }),
  [QUANTITY_TYPES.DENSITY]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.DENSITY,
    internalUnit: UNIT_TOKENS.KILOGRAM_PER_CUBIC_METER,
    supportedUnits: [UNIT_TOKENS.KILOGRAM_PER_CUBIC_METER]
  }),
  [QUANTITY_TYPES.TORQUE]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.TORQUE,
    internalUnit: UNIT_TOKENS.NEWTON_METER,
    supportedUnits: [UNIT_TOKENS.NEWTON_METER, UNIT_TOKENS.KILONEWTON_METER]
  }),
  [QUANTITY_TYPES.FREQUENCY]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.FREQUENCY,
    internalUnit: UNIT_TOKENS.HERTZ,
    supportedUnits: [UNIT_TOKENS.HERTZ, UNIT_TOKENS.KILOHERTZ, UNIT_TOKENS.MEGAHERTZ]
  }),
  [QUANTITY_TYPES.VOLTAGE]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.VOLTAGE,
    internalUnit: UNIT_TOKENS.VOLT,
    supportedUnits: [UNIT_TOKENS.VOLT, UNIT_TOKENS.KILOVOLT]
  }),
  [QUANTITY_TYPES.CURRENT]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.CURRENT,
    internalUnit: UNIT_TOKENS.AMPERE,
    supportedUnits: [UNIT_TOKENS.AMPERE, UNIT_TOKENS.MILLIAMPERE]
  }),
  [QUANTITY_TYPES.RESISTANCE]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.RESISTANCE,
    internalUnit: UNIT_TOKENS.OHM,
    supportedUnits: [UNIT_TOKENS.OHM, UNIT_TOKENS.KILOOHM]
  })
});
