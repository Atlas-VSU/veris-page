"use client";

import { useEffect, useState, type RefObject } from "react";

type UseInViewOptions = {
  threshold?: number | number[];
  minRatio?: number;
  initial?: boolean;
  onChange?: (entry: IntersectionObserverEntry) => void;
};

export function useInView(
  ref: RefObject<Element | null>,
  options: UseInViewOptions = {},
): boolean {
  const { threshold, minRatio = 0, initial = true, onChange } = options;
  const [inView, setInView] = useState(initial);
  const thresholdKey = Array.isArray(threshold) ? threshold.join(",") : String(threshold ?? "");

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const parsedThreshold = thresholdKey
      ? thresholdKey.includes(",")
        ? thresholdKey.split(",").map(Number)
        : Number(thresholdKey)
      : undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (!latest) return;
        setInView(minRatio > 0 ? latest.intersectionRatio >= minRatio : latest.isIntersecting);
        onChange?.(latest);
      },
      parsedThreshold !== undefined ? { threshold: parsedThreshold } : undefined,
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, thresholdKey, minRatio, onChange]);

  return inView;
}
