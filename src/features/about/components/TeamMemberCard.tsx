"use client";

import { memo } from "react";
import { CardImage, getOptimizedImageSources } from "@/features/shared";
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  Terminal,
  UserCheck,
  UserCog,
  UserRound,
} from "lucide-react";
import type { TeamMemberCardProps, TeamMemberIcon } from "../entities/team.entities";
import { useFolderBurst } from "../hooks/useFolderBurst";
import styles from "./TeamFolders.module.css";

const ICONS: Record<
  TeamMemberIcon,
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  terminal: Terminal,
  database: Database,
  briefcase: Briefcase,
  "user-cog": UserCog,
  "user-check": UserCheck,
  "check-circle": CheckCircle2,
};

export const TeamMemberCard = memo(function TeamMemberCard({
  member,
  size = "md",
  flipDirection,
}: TeamMemberCardProps) {
  const isLarge = size === "lg";
  const photoWidth = isLarge ? 480 : 384;
  const photo = member.imageUrl
    ? getOptimizedImageSources(member.imageUrl, photoWidth)
    : null;
  const Icon = (member.icon && ICONS[member.icon]) || UserRound;
  const fallback = (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/15 bg-card text-primary"
    >
      <Icon className={isLarge ? "h-7 w-7" : "h-6 w-6"} />
    </span>
  );

  const { folderRef, burstHostRef, popFolder, handleCardClick } = useFolderBurst();

  return (
    <div ref={folderRef} className={styles.folder} onClick={handleCardClick}>
      <div className={styles.backingPaper} aria-hidden="true" />
      <div
        key={`${member.year}:${member.id}`}
        className={`${styles.paper} text-center`}
        data-flip={flipDirection}
      >
        <div
          className={`relative mx-auto mb-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-md border border-primary/15 ${isLarge ? "bg-primary/10" : "bg-muted"}`}
        >
          {photo ? (
            <CardImage
              {...photo}
              alt={member.name}
              loading="lazy"
              decoding="async"
              width={photoWidth}
              height={photoWidth}
              fallback={fallback}
              skeletonClassName="rounded-none"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            fallback
          )}
        </div>
        <h4
          className={`break-words font-semibold leading-snug text-foreground ${isLarge ? "text-lg" : "text-base"}`}
        >
          {member.name}
        </h4>
        <p className="mt-1 break-words text-sm leading-snug text-muted-foreground">
          {member.title}
        </p>
      </div>
      <span ref={burstHostRef} className={styles.burstHost} aria-hidden="true" />
      <button
        type="button"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:right-2 focus-visible:top-2 focus-visible:z-10 focus-visible:rounded focus-visible:bg-card focus-visible:px-2 focus-visible:py-1 focus-visible:text-xs focus-visible:font-medium focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:hidden"
        aria-label={`Pop ${member.name}'s folder`}
        onClick={(event) => {
          event.stopPropagation();
          popFolder();
        }}
      >
        Pop
      </button>
    </div>
  );
});
