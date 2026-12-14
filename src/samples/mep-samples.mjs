import { UNIT_TOKENS } from "../constants/unit-token-catalog.mjs";
import { QUANTITY_TYPES } from "../constants/quantity-types.mjs";
import { VALUE_TYPES } from "../constants/value-types.mjs";
import { createSample } from "./create-sample.mjs";

/** Realistic MEP and industrial parameter samples. */
export const MEP_SAMPLES = Object.freeze({
  "power:fan-motor": createSample({
    id: "power:fan-motor",
    quantity: QUANTITY_TYPES.POWER,
    valueType: VALUE_TYPES.NUMBER,
    name: "Supply Fan Motor Power",
    description: "Typical supply fan motor rated power for an air handling unit.",
    input: { value: 7.5, unit: UNIT_TOKENS.KILOWATT },
    recommendedOutputPresetIds: ["power:kilowatt"]
  }),
  "power:pump-motor-watt": createSample({
    id: "power:pump-motor-watt",
    quantity: QUANTITY_TYPES.POWER,
    valueType: VALUE_TYPES.NUMBER,
    name: "Chilled Water Pump Power",
    description: "Small chilled water pump motor rating in watts.",
    input: { value: 550, unit: UNIT_TOKENS.WATT },
    recommendedOutputPresetIds: ["power:watt", "power:kilowatt"]
  }),
  "energy:ahu-daily": createSample({
    id: "energy:ahu-daily",
    quantity: QUANTITY_TYPES.ENERGY,
    valueType: VALUE_TYPES.NUMBER,
    name: "AHU Daily Energy",
    description: "Daily energy consumption of an air handling unit in kilowatt-hours.",
    input: { value: 180, unit: UNIT_TOKENS.KILOWATT_HOUR },
    recommendedOutputPresetIds: ["energy:kilowatt-hour"]
  }),
  "flow:chilled-water": createSample({
    id: "flow:chilled-water",
    quantity: QUANTITY_TYPES.FLOW,
    valueType: VALUE_TYPES.NUMBER,
    name: "Chilled Water Flow",
    description: "Chilled water design flow rate for a small air handling system.",
    input: { value: 12.5, unit: UNIT_TOKENS.LITER_PER_SECOND },
    recommendedOutputPresetIds: ["flow:liter-per-second", "flow:cubic-meter-per-second"]
  }),
  "flow:supply-air": createSample({
    id: "flow:supply-air",
    quantity: QUANTITY_TYPES.FLOW,
    valueType: VALUE_TYPES.NUMBER,
    name: "Supply Airflow",
    description: "Supply airflow rate in cubic meters per second for an air handling unit.",
    input: { value: 2.4, unit: UNIT_TOKENS.CUBIC_METER_PER_SECOND },
    recommendedOutputPresetIds: ["flow:cubic-meter-per-second", "flow:cubic-meter-per-hour"]
  }),
  "velocity:duct-air": createSample({
    id: "velocity:duct-air",
    quantity: QUANTITY_TYPES.VELOCITY,
    valueType: VALUE_TYPES.NUMBER,
    name: "Duct Air Velocity",
    description: "Typical supply duct air velocity in meters per second.",
    input: { value: 4.5, unit: UNIT_TOKENS.METER_PER_SECOND },
    recommendedOutputPresetIds: ["velocity:meter-per-second", "velocity:kilometer-per-hour", "velocity:foot-per-second"]
  }),
  "density:chilled-water": createSample({
    id: "density:chilled-water",
    quantity: QUANTITY_TYPES.DENSITY,
    valueType: VALUE_TYPES.NUMBER,
    name: "Chilled Water Density",
    description: "Density of chilled water used in HVAC calculations.",
    input: { value: 999.8, unit: UNIT_TOKENS.KILOGRAM_PER_CUBIC_METER },
    recommendedOutputPresetIds: ["density:kilogram-per-cubic-meter"]
  }),
  "torque:fan-shaft": createSample({
    id: "torque:fan-shaft",
    quantity: QUANTITY_TYPES.TORQUE,
    valueType: VALUE_TYPES.NUMBER,
    name: "Fan Shaft Torque",
    description: "Fan shaft design torque for equipment selection.",
    input: { value: 0.12, unit: UNIT_TOKENS.KILONEWTON_METER },
    recommendedOutputPresetIds: ["torque:newton-meter", "torque:kilonewton-meter"]
  }),
  "frequency:controller-clock": createSample({
    id: "frequency:controller-clock",
    quantity: QUANTITY_TYPES.FREQUENCY,
    valueType: VALUE_TYPES.NUMBER,
    name: "Controller Clock Frequency",
    description: "Controller clock frequency for an instrumentation panel.",
    input: { value: 16, unit: UNIT_TOKENS.MEGAHERTZ },
    recommendedOutputPresetIds: ["frequency:megahertz"]
  }),
  "voltage:distribution": createSample({
    id: "voltage:distribution",
    quantity: QUANTITY_TYPES.VOLTAGE,
    valueType: VALUE_TYPES.NUMBER,
    name: "Distribution Voltage",
    description: "Medium voltage distribution level for an industrial facility.",
    input: { value: 13.8, unit: UNIT_TOKENS.KILOVOLT },
    recommendedOutputPresetIds: ["voltage:kilovolt"]
  }),
  "current:sensor-loop": createSample({
    id: "current:sensor-loop",
    quantity: QUANTITY_TYPES.CURRENT,
    valueType: VALUE_TYPES.NUMBER,
    name: "Sensor Loop Current",
    description: "4-20 mA instrumentation loop current.",
    input: { value: 12, unit: UNIT_TOKENS.MILLIAMPERE },
    recommendedOutputPresetIds: ["current:milliampere"]
  }),
  "resistance:heater-coil": createSample({
    id: "resistance:heater-coil",
    quantity: QUANTITY_TYPES.RESISTANCE,
    valueType: VALUE_TYPES.NUMBER,
    name: "Heater Coil Resistance",
    description: "Heater coil resistance for an electric reheat coil.",
    input: { value: 2.2, unit: UNIT_TOKENS.KILOOHM },
    recommendedOutputPresetIds: ["resistance:kiloohm"]
  })
});
