"use client";

import { useSyncExternalStore } from "react";
import { getReducedMotionQuery, prefersReducedMotion } from "../utils/reducedMotion";

function subscribe(onChange: () => void) {
  const query = getReducedMotionQuery();
  if (!query) return () => {};
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion(serverSnapshot = true): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => serverSnapshot);
}
