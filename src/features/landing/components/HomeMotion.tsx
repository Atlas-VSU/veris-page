"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { artworkPaletteClass, LandingBackdrop } from "@/features/shared";
import styles from "./Home.module.css";

export function HomeMotion({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.entered);
        observer.unobserve(entry.target);
      }
    });
    page.current!.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`${styles.home} ${artworkPaletteClass}`} ref={page} data-landing="">
      <LandingBackdrop />
      {children}
    </div>
  );
}
