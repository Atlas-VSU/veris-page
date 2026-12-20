export interface SubscriptionTier {
    id: "basic" | "plus" | "premium" | string;
    name: string;
    tagline: string;
    rate: string;
    rateUnit: string;
    minimumNote: string;
    minStudents: number;
    floorPrice: number;
    subtitle?: string;
    features: string[];
    orgLimit: string;
}

export interface SubscriptionTierCardProps {
    tier: SubscriptionTier;
}

export interface PricingTableProps {
  tiers: SubscriptionTier[];
}