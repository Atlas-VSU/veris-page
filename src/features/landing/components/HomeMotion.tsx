"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cutoutPaths as shapes } from "@/features/shared";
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
    <div className={styles.home} ref={page} data-landing="">
      <div className={styles.background} aria-hidden="true">
        <div>
          {[shapes.flower, shapes.oval, shapes.seal, shapes.star, shapes.heart, shapes.ticket].map(
            (path) => (
              <svg key={path} viewBox="0 0 100 100">
                <path d={path} fillRule="evenodd" />
              </svg>
            ),
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
