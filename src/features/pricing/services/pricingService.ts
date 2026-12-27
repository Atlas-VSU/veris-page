import { supabase } from "@/lib/supabase/config";
import { fallbackTiers, type SubscriptionTier } from "../entities/pricing.entities";
import { applyPricingContent } from "./pricingContent";

export async function getPricingTiers(): Promise<SubscriptionTier[] | null> {
  try {
    const { data, error } = await supabase
      .from("site_content")
      .select("key, value")
      .like("key", "pricing_%");

    if (error || !data || data.length === 0) {
      if (error) console.error("Failed to fetch site_content pricing keys:", error);
      return null;
    }

    const contentMap = data.reduce(
      (acc, row) => {
        acc[row.key] = row.value;
        return acc;
      },
      {} as Record<string, string>,
    );

    return applyPricingContent(fallbackTiers, contentMap);
  } catch (err) {
    console.error("Unexpected error fetching pricing tiers:", err);
    return null;
  }
}
