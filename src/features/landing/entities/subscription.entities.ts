import type { ReactNode } from "react";

export type Tier = "basic" | "plus";

export interface TierOption {
  value: Tier;
  label: string;
}

export interface SubscriptionFormValues {
  orgName: string;
  orgEmail: string;
  requesterName: string;
  studentId: string;
  tier: Tier;
}

export type SubscriptionFormErrors = Partial<
  Record<keyof SubscriptionFormValues, string>
>;

export type SubscriptionSubmitStatus = "idle" | "submitting" | "submitted";

export interface BookDemoModalProps {
  trigger: ReactNode;
  triggerClassName?: string;
  onSubmit?: (values: SubscriptionFormValues) => void | Promise<void>;
}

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
