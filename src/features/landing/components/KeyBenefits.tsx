"use client";

import type { FC } from "react";
import {
  BookOpen,
  ClipboardCheck,
  Clock3,
  FileText,
  GraduationCap,
  IdCard,
  School,
  Stamp,
} from "lucide-react";
import {
  DEFAULT_BENEFITS,
  DEFAULT_TRUST_FEATURES,
  type KeyBenefitIconName,
  type KeyBenefitItem,
  type KeyBenefitsProps,
} from "../entities/landing.entities";
import { useBenefitMotion } from "../hooks/useBenefitMotion";
import styles from "./Home.module.css";

const scenes: Record<KeyBenefitIconName, [typeof BookOpen, typeof IdCard]> = {
  "user-check": [BookOpen, IdCard],
  "shield-check": [Clock3, ClipboardCheck],
  zap: [FileText, Stamp],
  sparkles: [School, GraduationCap],
};

function Benefit({ item }: { item: KeyBenefitItem }) {
  const scene = item.iconName ?? "sparkles";
  const [Base, Detail] = scenes[scene];
  const { art, base, detail, play } = useBenefitMotion(scene);

  return (
    <article data-reveal className={styles.benefit}>
      <div ref={art} className={styles.art} data-scene={scene} aria-hidden="true">
        <div>
          <Base ref={base} size={88} strokeWidth={1.25} />
          <Detail ref={detail} size={64} strokeWidth={1.5} />
        </div>
      </div>
      <div>
        {item.badge && <span className={styles.label}>{item.badge}</span>}
        <h3 className="mt-2 mb-3 text-2xl font-serif font-bold">
          <button
            type="button"
            className={styles.benefitTitle}
            onClick={play}
            aria-label={`Animate ${item.title}`}
          >
            {item.title}
          </button>
        </h3>
        <p className="leading-relaxed">{item.description}</p>
      </div>
    </article>
  );
}

export const KeyBenefits: FC<KeyBenefitsProps> = ({
  sectionTitle = "From registration to clearance",
  sectionSubtitle = "Students can see what they owe. Officers can see who’s cleared for the next event.",
  benefits = DEFAULT_BENEFITS,
  trustTitle = "Built to last beyond your term",
  trustSubtitle = "When new officers take over, the VERIS team keeps your organization’s system running.",
  trustFeatures = DEFAULT_TRUST_FEATURES,
  className = "",
}) => {
  return (
    <section className={`${styles.section} ${className}`}>
      <header className={styles.intro}>
        <h2>{sectionTitle}</h2>
        <p>{sectionSubtitle}</p>
      </header>
      <div className={styles.benefits}>
        {benefits.map((item) => (
          <Benefit key={item.id} item={item} />
        ))}
      </div>
      <div className={styles.support} data-reveal>
        <div>
          <h2>{trustTitle}</h2>
          <p>{trustSubtitle}</p>
        </div>
        <div className={styles.folder}>
          <ol>
            {trustFeatures.map((feature) => (
              <li key={feature.id}>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
