import { PricingTable, getPricingTiers, fallbackTiers } from "@/features/pricing";
import { LandingPage } from "@/features/shared";

export const revalidate = 60;

export const metadata = {
  title: "Pricing Tiers | VERIS Platform",
  description: "Explore subscription plans for VERIS campus organization management ecosystem.",
};

export default async function PricingPage() {
  const fetchedTiers = await getPricingTiers();
  const tiers = fetchedTiers?.length ? fetchedTiers : fallbackTiers;

  return (
    <LandingPage>
      <PricingTable tiers={tiers} />
    </LandingPage>
  );
}