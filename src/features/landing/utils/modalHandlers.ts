import type { Tier } from "../types/subscription-form.types";

/**
 * Builds the Select's onValueChange handler. base-ui's Select can report
 * `null` (e.g. on clear), so this guards against that before writing to form state.
 */
export function createTierChangeHandler(
  update: (field: "tier", value: Tier) => void,
) {
  return (value: Tier | null) => {
    if (value) update("tier", value);
  };
}
