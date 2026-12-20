"use client";

import { useEffect, useRef, useState } from "react";
import { CardImage } from "@/features/shared";
import type { TestimonialsProps } from "../types/types";
import { CtaSection } from "./CtaSection";
import { defaultTestimonials } from "../data/landing";
import { getFullName, getInitials, partitionTestimonials } from "../utils/testimonial";
import styles from "./Home.module.css";

export function Testimonials({
  pillText = "Campus stories",
  title = "In the words of student leaders",
  subtitle = "Officers share how USSC Connect changed clearance, payments, and attendance at VSU.",
  items = defaultTestimonials,
  ctaTitle,
  ctaSubtitle,
  ctaButtonText,
  ctaHref,
  showCta = true,
  className = "",
}: TestimonialsProps) {
  const { featured, firstRest, remainingRest } = partitionTestimonials(items);
  const stories = [featured, firstRest, ...remainingRest].filter((t) => t !== undefined);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const active = index < stories.length ? index : 0;
  const story = stories[active];
  const reader = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(true);
  const rotating = visible && !paused && !hovered && !reduced && !expanded && stories.length > 1;

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              setVisible(entry.intersectionRatio >= 0.25);
              if (!entry.isIntersecting && !reader.current?.contains(document.activeElement))
                setPaused(false);
            },
            { threshold: [0, 0.25] },
          );
    if (reader.current) observer?.observe(reader.current);
    return () => {
      preference.removeEventListener("change", sync);
      observer?.disconnect();
    };
  }, [stories.length]);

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

  return (
    <div className={`${styles.section} ${className}`}>
      {story && (
        <section aria-label={pillText} aria-roledescription="carousel">
          <header className={styles.intro}>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </header>
          <div
            className={styles.reader}
            ref={reader}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
            }}
            onPointerDown={() => setPaused(true)}
          >
            <div className={styles.people}>
              {stories.map((person, i) => (
                <button
                  type="button"
                  key={person.id ?? person.lastName}
                  aria-pressed={active === i}
                  onClick={() => select(i)}
                >
                  <span className={styles.portrait}>
                    {person.avatarPicture ? (
                      <CardImage
                        src={person.avatarPicture}
                        alt=""
                        loading="lazy"
                        fallback={getInitials(person.firstName, person.lastName)}
                        skeletonClassName="bg-primary-foreground/25"
                      />
                    ) : getInitials(person.firstName, person.lastName)}
                  </span>
                  <span>
                    {getFullName(person.firstName, person.lastName)}
                    <small>{person.role}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className={styles.story}>
              <p className={styles.service}>{story.service}</p>
              <div className={styles.quotes} aria-live={rotating ? "off" : "polite"} aria-atomic="true">
                {stories.map((person, i) => {
                  const paragraphs = person.message
                    .trim()
                    .split(/\n+/)
                    .map((line) => line.trim());
                  const open = active === i && expanded;
                  return (
                    <figure key={person.id ?? person.lastName} aria-hidden={i !== active}>
                      <blockquote>
                        <p>
                          “{paragraphs[0]}
                          {!open && "”"}
                        </p>
                        {open &&
                          paragraphs.slice(1).map((text, j) => (
                            <p key={j}>
                              {text}
                              {j === paragraphs.length - 2 && "”"}
                            </p>
                          ))}
                      </blockquote>
                      <figcaption>
                        {getFullName(person.firstName, person.lastName)}
                        <span>{person.role}</span>
                        {active === i && paragraphs.length > 1 && (
                          <button
                            type="button"
                            className={styles.read}
                            aria-expanded={expanded}
                            onClick={() => {
                              setPaused(true);
                              setExpanded(!expanded);
                            }}
                          >
                            {expanded ? "Show less" : "Read full story"}
                          </button>
                        )}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
      <CtaSection {...{ showCta, ctaTitle, ctaSubtitle, ctaButtonText, ctaHref }} />
    </div>
  );
}
