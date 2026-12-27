let query: MediaQueryList | null = null;

export function getReducedMotionQuery(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return null;
  query ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return query;
}

export function prefersReducedMotion(): boolean {
  return getReducedMotionQuery()?.matches ?? false;
}
