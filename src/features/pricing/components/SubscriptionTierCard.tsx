import { Check } from "lucide-react";
import { CardArtwork, interactiveCardClass } from "@/features/shared";
import type { SubscriptionTierCardProps } from "../entities/pricing.entities";
import styles from "./PricingTable.module.css";

export function SubscriptionTierCard({ tier }: SubscriptionTierCardProps) {
  return (
    <article className={`${styles.tier} ${interactiveCardClass}`} data-tier={tier.id}>
      <CardArtwork variant={tier.id === "plus" || tier.id === "premium" ? tier.id : "basic"} />
      <h2>{tier.name}</h2>
      <p className={styles.tagline}>{tier.tagline}</p>
      <p className={styles.rate}>
        <strong>{tier.rate}</strong>
        <span>{tier.rateUnit}</span>
      </p>
      <p className={styles.minimum}>{tier.minimumNote}</p>
      <p className={styles.limit}>{tier.orgLimit}</p>
      <h3 className={styles.subtitle}>{tier.subtitle || "Included Capabilities"}</h3>
      <ul className={styles.features}>
        {tier.features.map((feature, idx) => (
          <li key={idx}>
            <Check aria-hidden="true" size={18} strokeWidth={2.5} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
