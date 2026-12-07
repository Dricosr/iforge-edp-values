import { ReadOnlyCatalog } from "../base/read-only-catalog.mjs";
import { UNIT_TOKENS } from "../../constants/unit-token-catalog.mjs";
import { QUANTITY_TYPES } from "../../constants/quantity-types.mjs";
import { AngleQuantityProfile } from "./angle-quantity-profile.mjs";
import { AreaQuantityProfile } from "./area-quantity-profile.mjs";
import { ForceQuantityProfile } from "./force-quantity-profile.mjs";
import { LengthQuantityProfile } from "./length-quantity-profile.mjs";
import { MassQuantityProfile } from "./mass-quantity-profile.mjs";
import { PressureQuantityProfile } from "./pressure-quantity-profile.mjs";
import { RatioQuantityProfile } from "./ratio-quantity-profile.mjs";
import { SimpleQuantityProfile } from "./simple-quantity-profile.mjs";
import { TemperatureQuantityProfile } from "./temperature-quantity-profile.mjs";
import { TimeQuantityProfile } from "./time-quantity-profile.mjs";
import { VolumeQuantityProfile } from "./volume-quantity-profile.mjs";
import { MEP_QUANTITY_PROFILES } from "./mep-quantity-profiles.mjs";

const quantityProfiles = Object.freeze({
  [QUANTITY_TYPES.BOOL]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.BOOL,
    supportedUnits: [UNIT_TOKENS.BOOL]
  }),
  [QUANTITY_TYPES.COUNT]: new SimpleQuantityProfile({
    quantityType: QUANTITY_TYPES.COUNT,
    supportedUnits: [UNIT_TOKENS.UN]
  }),
  [QUANTITY_TYPES.LENGTH]: new LengthQuantityProfile(),
  [QUANTITY_TYPES.AREA]: new AreaQuantityProfile(),
  [QUANTITY_TYPES.VOLUME]: new VolumeQuantityProfile(),
  [QUANTITY_TYPES.ANGLE]: new AngleQuantityProfile(),
  [QUANTITY_TYPES.TEMPERATURE]: new TemperatureQuantityProfile(),
  [QUANTITY_TYPES.MASS]: new MassQuantityProfile(),
  [QUANTITY_TYPES.FORCE]: new ForceQuantityProfile(),
  [QUANTITY_TYPES.PRESSURE]: new PressureQuantityProfile(),
  [QUANTITY_TYPES.TIME]: new TimeQuantityProfile(),
  [QUANTITY_TYPES.RATIO]: new RatioQuantityProfile(),
  ...MEP_QUANTITY_PROFILES
});

export class QuantityProfileRegistry extends ReadOnlyCatalog {
  constructor() {
    super(quantityProfiles);
  }

  getProfile(quantity) {
    return this.get(quantity);
  }
}

export const quantityProfileRegistry = new QuantityProfileRegistry();
export const QUANTITY_PROFILES = quantityProfileRegistry.all();