import type { SubscriptionTier } from "../entities/pricing.entities";

function parseFeatures(value: string | undefined, fallback: string[]): string[] {
  if (!value) return fallback;
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((feature) => typeof feature === "string")
      ? parsed
      : fallback;
  } catch {
    return fallback;
  }
}

function parsePricingNumber(value: string | undefined, integer = false): number | undefined {
  if (typeof value !== "string" || !value.trim()) return;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return;
  if (integer && (!Number.isInteger(number) || number === 0)) return;
  return number;
}

function parsePricingText(value: string | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

export function applyPricingContent(
  tiers: SubscriptionTier[],
  content: Record<string, string>,
): SubscriptionTier[] {
  return tiers.map((tier) => {
    const prefix = `pricing_${tier.id}_`;
    const plan = {
      ...tier,
      orgLimit: parsePricingText(content[`${prefix}org_limit`]) || tier.orgLimit,
      features: parseFeatures(content[`${prefix}features`], tier.features),
    };

    const rate = parsePricingText(content[`${prefix}rate`]);
    const rateUnit = parsePricingText(content[`${prefix}rate_unit`]);
    const minStudents = parsePricingNumber(content[`${prefix}min_students`], true);
    const floorPrice = parsePricingNumber(content[`${prefix}floor_price`]);

    // Keep the rate, billing period and minimums from the same price schedule.
    if (!rate || !rateUnit || minStudents === undefined || floorPrice === undefined) return plan;

    return {
      ...plan,
      rate,
      rateUnit,
      minStudents,
      floorPrice,
      minimumNote: `Minimum ${minStudents} students · ₱${floorPrice}/yr floor`,
    };
  });
}
