import { CompactIntro } from "@/features/shared";
import { SubscriptionTierCard } from "./SubscriptionTierCard";
import type { PricingTableProps } from "../entities/pricing.entities";
import styles from "./PricingTable.module.css";

export function PricingTable({ tiers }: PricingTableProps) {
  return (
    <>
      <CompactIntro title={<span>Pricing</span>}>
        Student-scaled pricing for student organizations and student councils.
      </CompactIntro>
      <section aria-label="Pricing tiers" className={styles.tiers}>
        {tiers.map((tier) => (
          <SubscriptionTierCard key={tier.id} tier={tier} />
        ))}
      </section>
    </>
  );
}
