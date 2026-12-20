import type { SubscriptionTier } from "../types";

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

function parsePricingNumber(value: string | undefined, fallback: number, integer = false): number {
  if (typeof value !== "string" || !value.trim()) return fallback;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return fallback;
  if (integer && (!Number.isInteger(number) || number === 0)) return fallback;
  return number;
}

export function applyPricingContent(
  tiers: SubscriptionTier[],
  content: Record<string, string>,
): SubscriptionTier[] {
  return tiers.map((tier) => {
    const prefix = `pricing_${tier.id}_`;
    const minStudents = parsePricingNumber(content[`${prefix}min_students`], tier.minStudents, true);
    const floorPrice = parsePricingNumber(content[`${prefix}floor_price`], tier.floorPrice);

    return {
      ...tier,
      rate: content[`${prefix}rate`] ?? tier.rate,
      rateUnit: content[`${prefix}rate_unit`] ?? tier.rateUnit,
      minStudents,
      floorPrice,
      minimumNote: `Minimum ${minStudents} students · ₱${floorPrice}/yr floor`,
      orgLimit: content[`${prefix}org_limit`] ?? tier.orgLimit,
      features: parseFeatures(content[`${prefix}features`], tier.features),
    };
  });
}
