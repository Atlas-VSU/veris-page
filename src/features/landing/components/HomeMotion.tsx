"use client";

import type { ReactNode } from "react";
import { artworkPaletteClass, LandingBackdrop } from "@/features/shared";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Home.module.css";

export function HomeMotion({ children }: { children: ReactNode }) {
  const page = useScrollReveal(styles.entered);
  return (
    <div className={`${styles.home} ${artworkPaletteClass}`} ref={page} data-landing="">
      <LandingBackdrop />
      {children}
    </div>
  );
}
