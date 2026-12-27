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

export const fallbackTiers: SubscriptionTier[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Attendance Management",
    rate: "₱4",
    rateUnit: "/ student / semester",
    minimumNote: "Minimum 100 students · ₱800/yr floor",
    minStudents: 100,
    floorPrice: 800,
    orgLimit: "1 Org Account",
    features: [
      "Secure login",
      "Dashboard with real-time attendance trends",
      "Create & manage unlimited events",
      "Real-time attendee tracking & timestamps",
      "Quick check-in via student ID or name",
      "Member directory with bulk import",
      "Unlimited members and events",
      "Limited to 1 Org Account",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    tagline: "Basic + Financial Management",
    rate: "₱6",
    rateUnit: "/ student / semester",
    minimumNote: "Minimum 75 students · ₱900/yr floor",
    minStudents: 75,
    floorPrice: 900,
    subtitle: "Everything from BASIC plan plus:",
    orgLimit: "Max 3 Org Accounts",
    features: [
      "Membership fees (semester, event, custom)",
      "Define fine types & standard amounts",
      "Automated fees for registered members",
      "Automated fines from attendance records",
      "Officer-side clearance management",
      "Student-Facing Modules: Payment verification workflow, Self-Registration, and Update Information",
      "Max 3 Org Accounts",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Full Suite + Student Portal",
    rate: "₱7",
    rateUnit: "(Plan Not Yet Available)",
    minimumNote: "Minimum 60 students · ₱840/yr floor",
    minStudents: 60,
    floorPrice: 840,
    subtitle: "Everything from PLUS plan plus:",
    orgLimit: "Max 5 Org Accounts",
    features: [
      "Dedicated Student Portal Interface",
      "Student account via Google Sign-In",
      "Student dashboard: balances & history",
      "Waive Appeal for fees and fines",
      "Financial Reports and Analytics",
      "Max 5 Org Accounts",
    ],
  },
];
