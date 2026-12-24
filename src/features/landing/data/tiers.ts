import type {
  SubscriptionFormValues,
  Tier,
  TierOption,
} from "../types/subscription-form.types";

export const TIERS: TierOption[] = [
  { value: "basic", label: "Basic" },
  { value: "plus", label: "Plus" },
];

export function getTierLabel(tier: Tier) {
  return TIERS.find((option) => option.value === tier)?.label ?? "Basic";
}

export const EMPTY_SUBSCRIPTION_FORM: SubscriptionFormValues = {
  orgName: "",
  orgEmail: "",
  requesterName: "",
  studentId: "",
  tier: "basic",
};
