import { supabase } from "@/lib/supabase/config";
import type { SubscriptionFormValues } from "../entities/subscription.entities";

export class SubscriptionServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SubscriptionServiceError";
  }
}

export async function submitSubscriptionRequest(
  input: SubscriptionFormValues,
): Promise<void> {
  const signal = AbortSignal.timeout(15_000);
  const { error } = await supabase
    .from("subscriptions")
    .insert({
      org_name: input.orgName,
      org_email: input.orgEmail,
      requester_name: input.requesterName,
      student_id: input.studentId,
      tier: input.tier,
    })
    .abortSignal(signal);

  if (error) {
    throw new SubscriptionServiceError(
      signal.aborted
        ? "The request timed out. Check with the team before resubmitting to avoid duplicates."
        : "Could not submit your request. Please try again.",
    );
  }
}
