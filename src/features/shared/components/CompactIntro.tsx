import type { ReactNode } from "react";
import { DraggableCutouts } from "./DraggableCutouts";
import { LandingBackdrop } from "./LandingBackdrop";
import paletteStyles from "./Artwork.module.css";
import styles from "./CompactIntro.module.css";

export function LandingPage({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.page} ${paletteStyles.palette}`} data-landing="">
      <LandingBackdrop />
      {children}
    </div>
  );
}

export function CompactIntro({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.intro}>
      <DraggableCutouts side="left" compact />
      <div className={styles.copy}>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
      <DraggableCutouts side="right" compact />
    </section>
  );
}
