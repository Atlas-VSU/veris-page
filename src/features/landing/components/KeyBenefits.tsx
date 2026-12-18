import React from "react";
import {
  IdCard,
  ClipboardCheck,
  Stamp,
  School,
  GraduationCap,
  Clock3,
  FileText,
  BookOpen,
} from "lucide-react";
import styles from "./Home.module.css";

import type { KeyBenefitsProps } from "../types/types";
import { DEFAULT_BENEFITS, DEFAULT_TRUST_FEATURES } from "../data/data";

const scenes = {
  "user-check": [BookOpen, IdCard],
  "shield-check": [Clock3, ClipboardCheck],
  zap: [FileText, Stamp],
  sparkles: [School, GraduationCap],
};

export const KeyBenefits: React.FC<KeyBenefitsProps> = ({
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
        {benefits.map((item) => {
          const [Base, Detail] = scenes[item.iconName ?? "sparkles"];
          return (
            <article key={item.id} data-reveal className={styles.benefit}>
              <div className={styles.art} data-scene={item.iconName} aria-hidden="true">
                <div>
                  <Base size={88} strokeWidth={1.25} />
                  <Detail size={64} strokeWidth={1.5} />
                </div>
              </div>
              <div>
                {item.badge && <span className={styles.label}>{item.badge}</span>}
                <h3 className="mt-2 mb-3 text-2xl font-serif font-semibold">{item.title}</h3>
                <p className="leading-relaxed">{item.description}</p>
              </div>
            </article>
          );
        })}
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
                <svg viewBox="0 0 32 28" aria-hidden="true">
                  <path d="M3 14l8 10L29 4" />
                </svg>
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

export default KeyBenefits;
