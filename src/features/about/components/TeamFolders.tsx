"use client";

import { memo, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { releaseOnEscape } from "@/features/shared";
import { TeamMemberCard } from "./TeamMemberCard";
import { clipClickWindow, folderColumns, nextClipClick, spring } from "../utils/folderMotion";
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
  return folderColumns(window.matchMedia(narrow).matches, window.matchMedia(medium).matches);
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

type TeamFoldersProps = {
  members: readonly TeamMember[];
  size: TeamMemberCardProps["size"];
  flipDirection?: TeamMemberCardProps["flipDirection"];
};

function RopeArtwork({ sag = 0 }: { sag?: number }) {
  return (
    <>
      <svg viewBox="0 0 1000 72" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M 2 17 Q 500 ${17 + sag * 2} 998 17`} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className={styles.pin} />
      <span className={styles.pin} />
    </>
  );
}

const HangingFolder = memo(function HangingFolder({ member, size, flipDirection }: TeamMemberCardProps) {
  const [phase, setPhase] = useState<"idle" | "dropping" | "hidden" | "returning">("idle");
  const [clicks, setClicks] = useState({ count: 0, time: 0 });
  const slot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!clicks.count) return;
    const timer = window.setTimeout(() => setClicks({ count: 0, time: 0 }), clipClickWindow);
    return () => window.clearTimeout(timer);
  }, [clicks]);

  useEffect(() => {
    if (phase !== "hidden") return;
    const timer = window.setTimeout(() => setPhase("returning"), 3000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "dropping" && phase !== "returning") return;

    let active = true;
    function finish() {
      if (!active) return;
      active = false;
      setPhase(phase === "dropping" ? "hidden" : "idle");
    }

    // A missing or cancelled CSS animation must never leave the slot inert.
    const animations = slot.current?.getAnimations?.();
    if (animations) void Promise.allSettled(animations.map(animation => animation.finished)).then(finish);
    const timeout = window.setTimeout(finish, phase === "dropping" ? 700 : 500);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [phase]);

  function activateClip() {
    if (phase !== "idle") return;

    const next = nextClipClick(clicks, performance.now());
    if (next.count === 3) {
      setClicks({ count: 0, time: 0 });
      setPhase("dropping");
    } else {
      setClicks(next);
    }
  }

  return (
    <div className={styles.swing}>
      <button
        type="button"
        className={styles.clipButton}
        title="Click three times quickly to drop this folder"
        data-clicks={clicks.count}
        aria-label={`Activate three times quickly to drop ${member.name}'s folder`}
        aria-disabled={phase !== "idle"}
        onClick={activateClip}
      />
      <div
        ref={slot}
        className={styles.folderSlot}
        data-phase={phase}
        inert={phase !== "idle"}
      >
        <TeamMemberCard member={member} size={size} flipDirection={flipDirection} />
      </div>
    </div>
  );
});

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
            releaseOnEscape(event.currentTarget, id);
            settle();
          }
        }}
        onClick={(event) => {
          if (event.detail === 0) settle({ sag: 300, angle: 42 });
        }}
      >
        <RopeArtwork sag={pull.sag} />
      </button>
      <div className={`${styles.rope} ${styles.decorativeRope}`} aria-hidden="true">
        <RopeArtwork />
      </div>
      <ul className={styles.folders} style={{ gridTemplateColumns: `repeat(${members.length}, minmax(0, 1fr))` }}>
        {members.map((member, index) => {
          const position = (index + 0.5) / members.length;
          const weight = 4 * position * (1 - position);
          return (
            <li key={`${member.year}:${member.id}`} className={styles.hanger} style={{ transform: `translateY(${pull.sag * weight}px) rotate(${pull.angle * weight}deg)` }}>
              <HangingFolder member={member} size={size} flipDirection={flipDirection} />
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
