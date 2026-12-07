import { createPreset } from "./create-preset.mjs";
import { UNIT_TOKENS } from "../constants/unit-token-catalog.mjs";
import { OUTPUT_SUFFIX_MODES } from "../constants/output-suffix-modes.mjs";
import { QUANTITY_TYPES } from "../constants/quantity-types.mjs";

export const MEP_PRESETS = Object.freeze({
  "power:kilowatt": createPreset({
    id: "power:kilowatt",
    quantity: QUANTITY_TYPES.POWER,
    name: "Power (kW)",
    description: "Kilowatt output for electrical loads, fans, pumps and HVAC equipment.",
    unit: UNIT_TOKENS.KILOWATT,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "energy:kilowatt-hour": createPreset({
    id: "energy:kilowatt-hour",
    quantity: QUANTITY_TYPES.ENERGY,
    name: "Energy (kWh)",
    description: "Kilowatt-hour output for energy consumption and commissioning reports.",
    unit: UNIT_TOKENS.KILOWATT_HOUR,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "flow:cubic-meter-per-second": createPreset({
    id: "flow:cubic-meter-per-second",
    quantity: QUANTITY_TYPES.FLOW,
    name: "Flow (m³/s)",
    description: "Cubic meters per second for hydraulic and HVAC flow schedules.",
    unit: UNIT_TOKENS.CUBIC_METER_PER_SECOND,
    precision: 6,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "flow:liter-per-second": createPreset({
    id: "flow:liter-per-second",
    quantity: QUANTITY_TYPES.FLOW,
    name: "Flow (L/s)",
    description: "Liters per second for plumbing, piping and air-side systems.",
    unit: UNIT_TOKENS.LITER_PER_SECOND,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "velocity:kilometer-per-hour": createPreset({
    id: "velocity:kilometer-per-hour",
    quantity: QUANTITY_TYPES.VELOCITY,
    name: "Velocity (km/h)",
    description: "Kilometers per hour for air and fluid velocity schedules.",
    unit: UNIT_TOKENS.KILOMETER_PER_HOUR,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "density:kilogram-per-cubic-meter": createPreset({
    id: "density:kilogram-per-cubic-meter",
    quantity: QUANTITY_TYPES.DENSITY,
    name: "Density (kg/m³)",
    description: "Kilograms per cubic meter for material and fluid density values.",
    unit: UNIT_TOKENS.KILOGRAM_PER_CUBIC_METER,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "torque:kilonewton-meter": createPreset({
    id: "torque:kilonewton-meter",
    quantity: QUANTITY_TYPES.TORQUE,
    name: "Torque (kN·m)",
    description: "Kilonewton-meter output for structural and equipment torque values.",
    unit: UNIT_TOKENS.KILONEWTON_METER,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "frequency:megahertz": createPreset({
    id: "frequency:megahertz",
    quantity: QUANTITY_TYPES.FREQUENCY,
    name: "Frequency (MHz)",
    description: "Megahertz output for controls, electrical and instrumentation values.",
    unit: UNIT_TOKENS.MEGAHERTZ,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "voltage:kilovolt": createPreset({
    id: "voltage:kilovolt",
    quantity: QUANTITY_TYPES.VOLTAGE,
    name: "Voltage (kV)",
    description: "Kilovolt output for electrical distribution and equipment schedules.",
    unit: UNIT_TOKENS.KILOVOLT,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "current:milliampere": createPreset({
    id: "current:milliampere",
    quantity: QUANTITY_TYPES.CURRENT,
    name: "Current (mA)",
    description: "Milliampere output for controls, sensors and instrumentation loops.",
    unit: UNIT_TOKENS.MILLIAMPERE,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "resistance:kiloohm": createPreset({
    id: "resistance:kiloohm",
    quantity: QUANTITY_TYPES.RESISTANCE,
    name: "Resistance (kΩ)",
    description: "Kiloohm output for electrical resistance and instrumentation checks.",
    unit: UNIT_TOKENS.KILOOHM,
    precision: 3,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  })
});
