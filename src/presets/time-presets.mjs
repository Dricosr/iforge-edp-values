import { createPreset } from "./create-preset.mjs";
import { UNIT_TOKENS } from "../constants/unit-token-catalog.mjs";
import { OUTPUT_SUFFIX_MODES } from "../constants/output-suffix-modes.mjs";
import { QUANTITY_TYPES } from "../constants/quantity-types.mjs";

export const TIME_PRESETS = Object.freeze({
  "time:schedule-hour": createPreset({
    id: "time:schedule-hour",
    quantity: QUANTITY_TYPES.TIME,
    name: "Duration (h)",
    description: "Hour output for schedules, curing, and installation windows.",
    unit: UNIT_TOKENS.HOUR,
    precision: 1,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "time:coordination-minute": createPreset({
    id: "time:coordination-minute",
    quantity: QUANTITY_TYPES.TIME,
    name: "Duration (min)",
    description: "Minute output for coordination, sequencing, and process checks.",
    unit: UNIT_TOKENS.MINUTE,
    precision: 0,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "time:curing-hour": createPreset({
    id: "time:curing-hour",
    quantity: QUANTITY_TYPES.TIME,
    name: "Curing Duration (h)",
    description: "Higher-precision hour output for curing, drying, and staging instructions.",
    unit: UNIT_TOKENS.HOUR,
    precision: 2,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "time:detail-second": createPreset({
    id: "time:detail-second",
    quantity: QUANTITY_TYPES.TIME,
    name: "Detailed Duration (s)",
    description: "Second output for response times, control loops and short process intervals.",
    unit: UNIT_TOKENS.SECOND,
    precision: 1,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "time:schedule-day": createPreset({
    id: "time:schedule-day",
    quantity: QUANTITY_TYPES.TIME,
    name: "Duration (day)",
    description: "Day output for schedules, curing, installation windows and operations.",
    unit: UNIT_TOKENS.DAY,
    precision: 2,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  }),
  "time:schedule-week": createPreset({
    id: "time:schedule-week",
    quantity: QUANTITY_TYPES.TIME,
    name: "Duration (week)",
    description: "Week output for long-duration schedules, curing and project planning.",
    unit: UNIT_TOKENS.WEEK,
    precision: 2,
    showUnit: true,
    prefix: "",
    suffix: "",
    suffixMode: OUTPUT_SUFFIX_MODES.CODE
  })
});
