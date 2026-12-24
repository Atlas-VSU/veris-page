"use client";

import { memo, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { TeamMemberCard } from "./TeamMemberCard";
import { clipClickWindow, folderColumns, nextClipClick } from "../utils/folderMotion";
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

type TeamFoldersProps = {
  members: readonly TeamMember[];
  size: TeamMemberCardProps["size"];
  flipDirection?: TeamMemberCardProps["flipDirection"];
};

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
    <div className={styles.hangingFolder}>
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
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = row.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeAttribute("data-offscreen");
    };
  }, []);

  return (
    <div ref={row} className={styles.row}>
      <div className={styles.rope} aria-hidden="true">
        <span className={styles.pin} />
        <span className={styles.pin} />
      </div>
      <ul className={styles.folders} style={{ gridTemplateColumns: `repeat(${members.length}, minmax(0, 1fr))` }}>
        {members.map((member) => (
          <li key={`${member.year}:${member.id}`} className={styles.hanger}>
            <HangingFolder member={member} size={size} flipDirection={flipDirection} />
          </li>
        ))}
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
      {rows.map((row) => (
        <FolderRow key={JSON.stringify(row.map(({ year, id }) => [year, id]))} members={row} size={size} flipDirection={flipDirection} />
      ))}
    </div>
  );
}
