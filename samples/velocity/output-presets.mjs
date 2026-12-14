/**
 * Example: a typical 4.5 m/s duct-air velocity shown in the three fundamental
 * velocity units, using the output preset catalog.
 */

import { createValuePreview } from "../../src/core/services/create-value-preview.mjs";
import { PARAMETER_SAMPLES } from "../../src/samples/parameter-sample-catalog.mjs";

for (const presetId of [
  "velocity:meter-per-second",
  "velocity:kilometer-per-hour",
  "velocity:foot-per-second"
]) {
  const preview = createValuePreview({
    parameter: PARAMETER_SAMPLES["velocity:duct-air"],
    output: { presetId }
  });

  console.log(`${presetId}: ${preview.previews.display}`);
}
