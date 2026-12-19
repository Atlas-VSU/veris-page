"use client";

import React, { useCallback, useEffect, useRef } from "react";
import {
  IdCard,
  ClipboardCheck,
  Stamp,
  School,
  GraduationCap,
  Clock3,
  FileText,
  BookOpen,
} from "lucide-react";
import styles from "./Home.module.css";
import { createReleaseBurst } from "@/features/shared";

import type { KeyBenefitItem, KeyBenefitsProps } from "../types/types";
import { DEFAULT_BENEFITS, DEFAULT_TRUST_FEATURES } from "../data/data";

const scenes = {
  "user-check": [BookOpen, IdCard],
  "shield-check": [Clock3, ClipboardCheck],
  zap: [FileText, Stamp],
  sparkles: [School, GraduationCap],
};

const motions: Record<keyof typeof scenes, { base: Keyframe[]; detail: Keyframe[]; direction: number }> = {
  "user-check": {
    base: [
      { transform: "none" },
      { transform: "rotate(-7deg) scale(.94, 1.04)", offset: .3 },
      { transform: "rotate(3deg)", offset: .65 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translate(-42%, -28%) rotate(-12deg) scale(.78)", offset: .25 },
      { transform: "translate(25%, -36%) rotate(6deg) scale(1.16)", offset: .60 },
      { transform: "none" },
    ],
    direction: -.65,
  },
  "shield-check": {
    base: [
      { transform: "none" },
      { transform: "rotate(-6deg)", offset: .22 },
      { transform: "rotate(5deg)", offset: .45 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translateY(8%) scale(.94)", offset: .3 },
      { transform: "translateY(-20%) scale(1.12)", offset: .58 },
      { transform: "none" },
    ],
    direction: -Math.PI / 2,
  },
  zap: {
    base: [
      { transform: "none" },
      { transform: "none", offset: .38 },
      { transform: "translateY(10%) rotate(-5deg) scale(1.04, .92)", offset: .54 },
      { transform: "translateY(-4%)", offset: .74 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translate(-15%, -58%) rotate(-12deg)", offset: .28 },
      { transform: "translate(-30%, 0) scale(1.08, .86)", offset: .5 },
      { transform: "translateY(-12%) scale(.98, 1.08)", offset: .7 },
      { transform: "none" },
    ],
    direction: -2.25,
  },
  sparkles: {
    base: [
      { transform: "none" },
      { transform: "translateY(7%) scale(1.08, .94)", offset: .22 },
      { transform: "translateY(-3%) rotate(3deg)", offset: .68 },
      { transform: "none" },
    ],
    detail: [
      { transform: "none" },
      { transform: "translateY(11%) rotate(-12deg) scale(.9)", offset: .14 },
      { transform: "translate(-5%, -92%) rotate(28deg) scale(1.15)", offset: .45 },
      { transform: "translate(12%, -22%) rotate(-8deg)", offset: .75 },
      { transform: "none" },
    ],
    direction: -Math.PI / 2,
  },
};

function Benefit({ item }: { item: KeyBenefitItem }) {
  const scene = item.iconName ?? "sparkles";
  const [Base, Detail] = scenes[scene];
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

  function play() {
    const host = art.current;
    const first = base.current;
    const second = detail.current;
    if (!host || !first || !second) return;
    clear();
    host.dataset.active = "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
        running.push(hands.animate([
          { transform: "rotate(0deg)" },
          { transform: "rotate(360deg)" },
        ], { duration: 480, easing: "steps(4, end)" }));
      }
      const check = second.querySelector<SVGPathElement>("path:last-child");
      if (check) {
        const length = String(check.getTotalLength());
        running.push(check.animate([
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDasharray: length, strokeDashoffset: length, offset: .35 },
          { strokeDasharray: length, strokeDashoffset: "0", offset: .64 },
          { strokeDasharray: length, strokeDashoffset: "0" },
        ], options));
      }
    }
    running.push(...createReleaseBurst(host, motion.direction, first.clientWidth));
    animations.current = running;
    primary.onfinish = () => {
      if (animations.current[0] === primary) clear();
    };
  }

  return (
    <article data-reveal className={styles.benefit}>
      <div ref={art} className={styles.art} data-scene={scene} aria-hidden="true">
        <div>
          <Base ref={base} size={88} strokeWidth={1.25} />
          <Detail ref={detail} size={64} strokeWidth={1.5} />
        </div>
      </div>
      <div>
        {item.badge && <span className={styles.label}>{item.badge}</span>}
        <h3 className="mt-2 mb-3 text-2xl font-serif font-semibold">
          <button type="button" className={styles.benefitTitle} onClick={play} aria-label={`Animate ${item.title}`}>
            {item.title}
          </button>
        </h3>
        <p className="leading-relaxed">{item.description}</p>
      </div>
    </article>
  );
}

export const KeyBenefits: React.FC<KeyBenefitsProps> = ({
  sectionTitle = "From registration to clearance",
  sectionSubtitle = "Students can see what they owe. Officers can see who’s cleared for the next event.",
  benefits = DEFAULT_BENEFITS,
  trustTitle = "Built to last beyond your term",
  trustSubtitle = "When new officers take over, the VERIS team keeps your organization’s system running.",
  trustFeatures = DEFAULT_TRUST_FEATURES,
  className = "",
}) => {
  return (
    <section className={`${styles.section} ${className}`}>
      <header className={styles.intro}>
        <h2>{sectionTitle}</h2>
        <p>{sectionSubtitle}</p>
      </header>
      <div className={styles.benefits}>
        {benefits.map((item) => <Benefit key={item.id} item={item} />)}
      </div>
      <div className={styles.support} data-reveal>
        <div>
          <h2>{trustTitle}</h2>
          <p>{trustSubtitle}</p>
        </div>
        <div className={styles.folder}>
          <ol>
            {trustFeatures.map((feature) => (
              <li key={feature.id}>
                <svg viewBox="0 0 32 28" aria-hidden="true">
                  <path d="M3 14l8 10L29 4" />
                </svg>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default KeyBenefits;
