"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CtaSectionProps } from "../entities/landing.entities";
import { useEnvelopeDrag } from "../hooks/useEnvelopeDrag";
import styles from "./Home.module.css";

function Envelope() {
  const { envelope, paper, handleProps } = useEnvelopeDrag();

  return (
    <div className={styles.envelope} ref={envelope}>
      <svg className={styles.envelopeArtwork} viewBox="0 0 320 260">
        <path
          aria-hidden="true"
          fill="var(--gold)"
          d="M27 104L146 17Q160 6 174 17L293 104V234H27Z"
        />
        <g className={styles.letterHover}>
          <g className={styles.letterPaper} ref={paper}>
            <rect x="55" y="40" width="210" height="155" rx="8" fill="var(--background)" />
            <path
              d="M84 77h76m-76 22h148m-148 22h118"
              stroke="var(--accent)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              fill="var(--red)"
              d="M221 89c-6-8-31-20-20-34q8-8 20 3q12-11 20-3c11 14-14 26-20 34Z"
            />
            <foreignObject x="55" y="40" width="210" height="155">
              <button
                type="button"
                className={styles.letterHandle}
                aria-label="Pull the letter from the envelope"
                {...handleProps}
              />
            </foreignObject>
          </g>
        </g>
        <path
          fill="var(--secondary)"
          d="M27 104L160 183L293 104V230Q293 240 283 240H37Q27 240 27 230Z"
        />
        <path
          fill="var(--gold)"
          d="M27 232L148 155Q160 148 172 155L293 232Q293 240 281 240H39Q27 240 27 232Z"
        />
      </svg>
    </div>
  );
}

export function CtaSection({
  showCta = true,
  ctaTitle = "What takes up your officers’ time?",
  ctaSubtitle = "Tell us how your organization handles registration, attendance, or clearance. We’ll walk you through how VERIS can help.",
  ctaButtonText = "Talk to the team",
  ctaHref = "/contact",
}: CtaSectionProps) {
  if (!showCta) return null;
  return (
    <section className={styles.closing} data-reveal>
      <div>
        <h2>{ctaTitle}</h2>
        <p>{ctaSubtitle}</p>
        <Link href={ctaHref} className={styles.action}>
          {ctaButtonText} <ArrowUpRight size={18} />
        </Link>
      </div>
      <Envelope />
    </section>
  );
}
