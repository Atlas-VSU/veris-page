"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { TeamMemberCard } from "./TeamMemberCard";
import type { TeamMember, TeamMemberCardProps } from "../types/team.types";
import styles from "./TeamFolders.module.css";

const narrow = "(max-width: 639px)";
const medium = "(max-width: 1023px)";

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(narrow), window.matchMedia(medium)];
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
}

function columns() {
  return window.matchMedia(narrow).matches ? 2 : window.matchMedia(medium).matches ? 3 : 4;
}

type Motion = { sag: number; angle: number };

type Drag = {
  id: number;
  x: number;
  y: number;
  base: Motion;
  velocity: Motion;
  lastTime: number;
  moved: boolean;
};

const rest: Motion = { sag: 0, angle: 0 };

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

// Closed-form underdamped spring. Velocity is measured in units per second.
function spring(position: number, velocity: number, time: number, frequency: number, damping: number) {
  const decay = frequency * damping;
  const oscillation = frequency * Math.sqrt(1 - damping ** 2);
  return Math.exp(-decay * time) * (
    position * Math.cos(oscillation * time) +
    (velocity + decay * position) / oscillation * Math.sin(oscillation * time)
  );
}

type TeamFoldersProps = {
  members: readonly TeamMember[];
  size: TeamMemberCardProps["size"];
  flipDirection?: TeamMemberCardProps["flipDirection"];
};

function FolderRow({ members, size, flipDirection }: TeamFoldersProps) {
  const [pull, setPull] = useState(rest);
  const current = useRef(rest);
  const pointer = useRef<Drag | null>(null);
  const animation = useRef(0);

  useEffect(() => () => cancelAnimationFrame(animation.current), []);

  function update(next: Motion) {
    current.current = next;
    setPull(next);
  }

  function settle(velocity: Motion = rest) {
    cancelAnimationFrame(animation.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update(rest);
      return;
    }

    const from = current.current;
    const started = performance.now();
    const sagVelocity = clamp(velocity.sag, -360, 360);
    const angularVelocity = clamp(velocity.angle, -100, 100);

    function frame(now: number) {
      const time = (now - started) / 1000;
      // The rope straightens faster than the folders can swing around their clips.
      const sag = spring(from.sag, sagVelocity, time, 19, .33);
      const angle = spring(from.angle, angularVelocity, time, 11, .32);

      if (time >= 1.8) {
        update(rest);
        return;
      }

      update({ sag: clamp(sag, -16, 44), angle: clamp(angle, -12, 12) });
      animation.current = requestAnimationFrame(frame);
    }

    animation.current = requestAnimationFrame(frame);
  }

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (pointer.current || event.button !== 0) return;
    cancelAnimationFrame(animation.current);
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      base: current.current,
      velocity: rest,
      lastTime: performance.now(),
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const drag = pointer.current;
    if (drag?.id !== event.pointerId) return;

    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const now = performance.now();
    const elapsed = Math.max((now - drag.lastTime) / 1000, .008);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = {
      sag: clamp(drag.base.sag + dy + Math.abs(dx) * .12, -16, 44),
      angle: reduced ? 0 : clamp(drag.base.angle + dx * .14 + dy * .06, -12, 12),
    };

    drag.velocity = {
      sag: drag.velocity.sag * .35 + (next.sag - current.current.sag) / elapsed * .65,
      angle: drag.velocity.angle * .35 + (next.angle - current.current.angle) / elapsed * .65,
    };
    drag.lastTime = now;
    drag.moved ||= Math.hypot(dx, dy) >= 4;
    update(next);
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    const drag = pointer.current;
    if (drag?.id !== event.pointerId) return;
    pointer.current = null;

    if (event.type !== "pointerup") {
      settle();
      return;
    }

    if (!drag.moved) {
      settle({ sag: 240, angle: 32 });
      return;
    }

    // A stationary hold should release with almost no residual pointer velocity.
    const freshness = Math.exp(-(performance.now() - drag.lastTime) / 75);
    settle({
      sag: drag.velocity.sag * freshness,
      angle: drag.velocity.angle * freshness,
    });
  }

  return (
    <div className={styles.row}>
      <button
        type="button"
        className={styles.rope}
        aria-label="Tug the string connecting these team member folders"
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onKeyDown={(event) => {
          if (event.key === "Escape" && pointer.current) {
            const { id } = pointer.current;
            pointer.current = null;
            event.currentTarget.releasePointerCapture(id);
            settle();
          }
        }}
        onClick={(event) => {
          if (event.detail === 0) settle({ sag: 300, angle: 42 });
        }}
      >
        <svg viewBox="0 0 1000 72" preserveAspectRatio="none" aria-hidden="true">
          <path d={`M 2 17 Q 500 ${17 + pull.sag * 2} 998 17`} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={styles.pin} />
        <span className={styles.pin} />
      </button>
      <ul className={styles.folders} style={{ gridTemplateColumns: `repeat(${members.length}, minmax(0, 1fr))` }}>
        {members.map((member, index) => {
          const position = (index + 0.5) / members.length;
          const weight = 4 * position * (1 - position);
          return (
            <li key={index} className={styles.hanger} style={{ transform: `translateY(${pull.sag * weight}px) rotate(${pull.angle * weight}deg)` }}>
              <div className={styles.swing}>
                <div className={styles.clip} aria-hidden="true" />
                <TeamMemberCard member={member} size={size} flipDirection={flipDirection} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function TeamFolders({ members, size, flipDirection }: TeamFoldersProps) {
  const count = useSyncExternalStore(subscribe, columns, () => 2);
  const rows = Array.from({ length: Math.ceil(members.length / count) }, (_, index) =>
    members.slice(index * count, (index + 1) * count),
  );

  return (
    <div className={styles.rows}>
      {rows.map((row, index) => (
        <FolderRow key={index} members={row} size={size} flipDirection={flipDirection} />
      ))}
    </div>
  );
}
