"use client";

import { useEffect, useRef } from "react";

export function useScrollReveal(enteredClass: string) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(enteredClass);
        observer.unobserve(entry.target);
      }
    });
    root.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enteredClass]);

  return container;
}
