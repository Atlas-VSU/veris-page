import { LandingPage } from "@/features/shared";
import { Hero } from "./Hero";
import { TeamSection } from "./TeamSection";
import styles from "./AboutPage.module.css";

export function AboutOverview() {
  return (
    <div className={styles.page}>
      <LandingPage>
        <Hero />
        <TeamSection />
      </LandingPage>
    </div>
  );
}