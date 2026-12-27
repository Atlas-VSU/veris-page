"use client";

import { useCallback, useEffect, useRef } from "react";
import { createReleaseBurst, prefersReducedMotion } from "@/features/shared";
import type { KeyBenefitIconName } from "../entities/landing.entities";

const motions: Record<
  KeyBenefitIconName,
  { base: Keyframe[]; detail: Keyframe[]; direction: number }
> = {
  "user-check": {
    base: [
      { transform: "none" },
      { transform: "rotate(-7deg) scale(.94, 1.04)", offset: 0.3 },
      { transform: "rotate(3deg)", offset: 0.65 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translate(-42%, -28%) rotate(-12deg) scale(.78)", offset: 0.25 },
      { transform: "translate(25%, -36%) rotate(6deg) scale(1.16)", offset: 0.6 },
      { transform: "none" },
    ],
    direction: -0.65,
  },
  "shield-check": {
    base: [
      { transform: "none" },
      { transform: "rotate(-6deg)", offset: 0.22 },
      { transform: "rotate(5deg)", offset: 0.45 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translateY(8%) scale(.94)", offset: 0.3 },
      { transform: "translateY(-20%) scale(1.12)", offset: 0.58 },
      { transform: "none" },
    ],
    direction: -Math.PI / 2,
  },
  zap: {
    base: [
      { transform: "none" },
      { transform: "none", offset: 0.38 },
      { transform: "translateY(10%) rotate(-5deg) scale(1.04, .92)", offset: 0.54 },
      { transform: "translateY(-4%)", offset: 0.74 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translate(-15%, -58%) rotate(-12deg)", offset: 0.28 },
      { transform: "translate(-30%, 0) scale(1.08, .86)", offset: 0.5 },
      { transform: "translateY(-12%) scale(.98, 1.08)", offset: 0.7 },
      { transform: "none" },
    ],
    direction: -2.25,
  },
  sparkles: {
    base: [
      { transform: "none" },
      { transform: "translateY(7%) scale(1.08, .94)", offset: 0.22 },
      { transform: "translateY(-3%) rotate(3deg)", offset: 0.68 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translateY(11%) rotate(-12deg) scale(.9)", offset: 0.14 },
      { transform: "translate(-5%, -92%) rotate(28deg) scale(1.15)", offset: 0.45 },
      { transform: "translate(12%, -22%) rotate(-8deg)", offset: 0.75 },
      { transform: "none" },
    ],
    direction: -Math.PI / 2,
  },
};

export function useBenefitMotion(scene: KeyBenefitIconName) {
  const art = useRef<HTMLDivElement>(null);
  const base = useRef<SVGSVGElement>(null);
  const detail = useRef<SVGSVGElement>(null);
  const animations = useRef<Animation[]>([]);
  const feedbackTimer = useRef<number | undefined>(undefined);

  const clear = useCallback(() => {
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
    window.clearTimeout(feedbackTimer.current);
    if (art.current) {
      delete art.current.dataset.active;
    }
  }, []);

  useEffect(() => clear, [clear]);

  const play = useCallback(() => {
    const host = art.current;
    const first = base.current;
    const second = detail.current;
    if (!host || !first || !second) return;
    clear();
    host.dataset.active = "";
    if (prefersReducedMotion()) {
      feedbackTimer.current = window.setTimeout(clear, 350);
      return;
    }

    const motion = motions[scene];
    const options = { duration: 680, easing: "ease-in-out" };
    const primary = first.animate(motion.base, options);
    const secondary = second.animate(motion.detail, options);
    const running = [primary, secondary];

    if (scene === "shield-check") {
      const hands = first.querySelector("path");
      if (hands) {
        running.push(
          hands.animate(
            [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
            { duration: 480, easing: "steps(4, end)" },
          ),
        );
      }
      const check = second.querySelector<SVGPathElement>("path:last-child");
      if (check) {
        const length = String(check.getTotalLength());
        running.push(
          check.animate(
            [
              { strokeDasharray: length, strokeDashoffset: length },
              { strokeDasharray: length, strokeDashoffset: length, offset: 0.35 },
              { strokeDasharray: length, strokeDashoffset: "0", offset: 0.64 },
              { strokeDasharray: length, strokeDashoffset: "0" },
            ],
            options,
          ),
        );
      }
    }

    running.push(...createReleaseBurst(host, motion.direction, first.clientWidth));
    animations.current = running;
    primary.onfinish = () => {
      if (animations.current[0] === primary) clear();
    };
  }, [clear, scene]);

  return { art, base, detail, play };
}
