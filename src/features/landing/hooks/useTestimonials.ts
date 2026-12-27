"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { useInView, usePrefersReducedMotion } from "@/features/shared";
import type { Testimonial } from "../entities/landing.entities";
import { orderTestimonials } from "../utils/testimonial";

export function useTestimonials(items: Testimonial[]) {
  const stories = useMemo(() => orderTestimonials(items), [items]);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reader = useRef<HTMLDivElement>(null);

  const handleVisibilityChange = useCallback((entry: IntersectionObserverEntry) => {
    if (!entry.isIntersecting && !reader.current?.contains(document.activeElement)) {
      setPaused(false);
    }
  }, []);

  const visible = useInView(reader, {
    threshold: [0, 0.25],
    minRatio: 0.25,
    initial: false,
    onChange: handleVisibilityChange,
  });
  const reduced = usePrefersReducedMotion();

  const active = index < stories.length ? index : 0;
  const story = stories[active];
  const rotating =
    visible && !paused && !focused && !hovered && !reduced && !expanded && stories.length > 1;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % stories.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [rotating, stories.length]);

  function select(next: number) {
    setPaused(true);
    setIndex(next);
    setExpanded(false);
  }

  function toggleExpanded() {
    setPaused(true);
    setExpanded((prev) => !prev);
  }

  const readerHandlers = {
    onPointerEnter: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") setHovered(true);
    },
    onPointerLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: (e: FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
    },
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "touch") setPaused(true);
    },
  };

  return {
    stories,
    active,
    story,
    expanded,
    rotating,
    reader,
    select,
    toggleExpanded,
    readerHandlers,
  };
}
