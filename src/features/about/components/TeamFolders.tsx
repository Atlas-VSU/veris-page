"use client";

import { memo, type RefObject } from "react";
import type { TeamFoldersProps, TeamMemberCardProps } from "../entities/team.entities";
import { useFolderColumns } from "../hooks/useFolderColumns";
import { useHangingFolder } from "../hooks/useHangingFolder";
import { useRopeTug } from "../hooks/useRopeTug";
import { TeamMemberCard } from "./TeamMemberCard";
import styles from "./TeamFolders.module.css";

function RopeArtwork({ pathRef }: { pathRef?: RefObject<SVGPathElement | null> }) {
  return (
    <>
      <svg viewBox="0 0 1000 36" preserveAspectRatio="none" aria-hidden="true">
        <path ref={pathRef} d="M 2 17 Q 500 17 998 17" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className={styles.pin} />
      <span className={styles.pin} />
    </>
  );
}

const HangingFolder = memo(function HangingFolder({ member, size, flipDirection }: TeamMemberCardProps) {
  const { phase, clickCount, slotRef, activateClip } = useHangingFolder();

  return (
    <div className={styles.hangingFolder}>
      <button
        type="button"
        className={styles.clipButton}
        title="Click three times quickly to drop this folder"
        data-clicks={clickCount}
        aria-label={`Activate three times quickly to drop ${member.name}'s folder`}
        aria-disabled={phase !== "idle"}
        onClick={activateClip}
      />
      <div
        ref={slotRef}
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
  const { rowRef, pathRef, setHangerRef, ropeProps } = useRopeTug(
    members.length,
    members[0]?.year ?? "",
  );

  return (
    <div ref={rowRef} className={styles.row}>
      <button
        type="button"
        className={styles.rope}
        aria-label="Tug the string connecting these team member folders"
        {...ropeProps}
      >
        <RopeArtwork pathRef={pathRef} />
      </button>
      <div className={`${styles.rope} ${styles.decorativeRope}`} aria-hidden="true">
        <RopeArtwork />
      </div>
      <ul className={styles.folders} style={{ gridTemplateColumns: `repeat(${members.length}, minmax(0, 1fr))` }}>
        {members.map((member, index) => (
          <li
            key={`${member.year}:${member.id}`}
            ref={(element) => setHangerRef(index, element)}
            className={styles.hanger}
          >
            <HangingFolder member={member} size={size} flipDirection={flipDirection} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TeamFolders({ members, size, flipDirection }: TeamFoldersProps) {
  const count = useFolderColumns();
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
