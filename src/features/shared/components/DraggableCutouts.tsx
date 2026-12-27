"use client";

import type { CSSProperties } from "react";
import {
  COMPACT_LEFT_CUTOUTS,
  COMPACT_RIGHT_CUTOUTS,
  CUTOUT_SHAPES,
  LEFT_CUTOUTS,
  RIGHT_CUTOUTS,
} from "../entities/cutouts";
import type { CutoutSide } from "../entities/shared.types";
import { useDraggableCutouts } from "../hooks/useDraggableCutouts";
import styles from "./LandingArtwork.module.css";

export function DraggableCutouts({
  side,
  compact = false,
}: {
  side: CutoutSide;
  compact?: boolean;
}) {
  const cutouts = compact
    ? side === "left"
      ? COMPACT_LEFT_CUTOUTS
      : COMPACT_RIGHT_CUTOUTS
    : side === "left"
      ? LEFT_CUTOUTS
      : RIGHT_CUTOUTS;

  const {
    containerRef,
    visible,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onClick,
    onKeyDown,
  } = useDraggableCutouts(compact, styles.turned);

  return (
    <div
      ref={containerRef}
      data-offscreen={!visible ? "" : undefined}
      className={styles[side] + (compact ? " " + styles.compact : "")}
    >
      {cutouts.map(([shape, ink, x, y, size, angle], i) => (
        <button
          key={i}
          type="button"
          tabIndex={i === 0 ? 0 : -1}
          aria-label={`Turn the ${ink} ${shape}`}
          style={
            {
              "--i": i,
              left: x + "%",
              top: y + "%",
              width: size + "%",
              color: `var(--${ink})`,
              rotate: angle + "deg",
            } as CSSProperties
          }
          onPointerDown={(event) => onPointerDown(event, angle)}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onLostPointerCapture={onPointerCancel}
          onClick={onClick}
          onKeyDown={onKeyDown}
        >
          <span data-paper="" className={styles.paper}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path fill="currentColor" fillRule="evenodd" d={CUTOUT_SHAPES[shape]} />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );
}
