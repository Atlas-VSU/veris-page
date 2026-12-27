"use client";

import { CardImage, getOptimizedImageSources } from "@/features/shared";
import {
  DEFAULT_TESTIMONIALS,
  type TestimonialsProps,
} from "../entities/landing.entities";
import { useTestimonials } from "../hooks/useTestimonials";
import { getFullName, getInitials } from "../utils/testimonial";
import { CtaSection } from "./CtaSection";
import styles from "./Home.module.css";

export function Testimonials({
  pillText = "Campus stories",
  title = "In the words of student leaders",
  subtitle = "Officers share how USSC Connect changed clearance, payments, and attendance at VSU.",
  items = DEFAULT_TESTIMONIALS,
  ctaTitle,
  ctaSubtitle,
  ctaButtonText,
  ctaHref,
  showCta = true,
  className = "",
}: TestimonialsProps) {
  const {
    stories,
    active,
    story,
    expanded,
    rotating,
    reader,
    select,
    toggleExpanded,
    readerHandlers,
  } = useTestimonials(items);

  return (
    <div className={`${styles.section} ${className}`}>
      {story && (
        <section aria-label={pillText} aria-roledescription="carousel">
          <header className={styles.intro}>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </header>
          <div className={styles.reader} ref={reader} {...readerHandlers}>
            <div className={styles.people}>
              {stories.map((person, i) => (
                <button
                  type="button"
                  key={`${person.id ?? `${person.firstName}-${person.lastName}`}`}
                  aria-pressed={active === i}
                  onClick={() => select(i)}
                >
                  <span className={styles.portrait}>
                    {person.avatarPicture ? (
                      <CardImage
                        {...getOptimizedImageSources(person.avatarPicture, 128)}
                        alt=""
                        width={56}
                        height={56}
                        loading="lazy"
                        fallback={getInitials(person.firstName, person.lastName)}
                        skeletonClassName="bg-primary-foreground/25"
                      />
                    ) : (
                      getInitials(person.firstName, person.lastName)
                    )}
                  </span>
                  <span>
                    {getFullName(person.firstName, person.lastName)}
                    <small>{person.role}</small>
                  </span>
                </button>
              ))}
            </div>
            <div>
              <p className={styles.service}>{story.service}</p>
              <div
                className={styles.quotes}
                aria-live={rotating ? "off" : "polite"}
                aria-atomic="true"
              >
                {stories.map((person, i) => {
                  const paragraphs = person.message
                    .trim()
                    .split(/\n+/)
                    .map((line) => line.trim());
                  const open = active === i && expanded;
                  return (
                    <figure
                      key={`${person.id ?? `${person.firstName}-${person.lastName}`}`}
                      aria-hidden={i !== active}
                    >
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
                            onClick={toggleExpanded}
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
