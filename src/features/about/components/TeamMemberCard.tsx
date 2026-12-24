"use client";

import { getImageProps } from "next/image";
import { memo, useEffect, useRef } from "react";
import { CardImage, createReleaseBurst } from "@/features/shared";
import {
  Code2,
  Terminal,
  Database,
  Briefcase,
  UserCheck,
  CheckCircle2,
  UserCog,
  UserRound,
} from "lucide-react";

import type { TeamMemberCardProps, TeamMemberIcon } from "../types/team.types";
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

const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publicStorage = projectUrl && new URL("/storage/v1/object/public/", projectUrl);

function getPhotoSources(src: string, alt: string, size: number) {
  if (!publicStorage || publicStorage.protocol !== "https:") return { src };

  let photo: URL;
  try {
    photo = new URL(src);
  } catch {
    return { src };
  }
  // The project URL can end in a slash before the Storage path is appended.
  photo.pathname = photo.pathname.replace(/^\/{2,}/, "/");
  if (!photo.href.startsWith(publicStorage.href)) return { src };

  const { props } = getImageProps({ src: photo.href, alt, width: size, height: size });
  return { src: props.src, srcSet: props.srcSet };
}

export const TeamMemberCard = memo(function TeamMemberCard({ member, size = "md", flipDirection }: TeamMemberCardProps) {
  const isLarge = size === "lg";
  const photoSize = isLarge ? 176 : 128;
  const photo = member.imageUrl && getPhotoSources(member.imageUrl, member.name, photoSize);
  const Icon = (member.icon && ICONS[member.icon]) || UserRound;
  const fallback = (
    <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/15 bg-card text-primary">
      <Icon className={isLarge ? "h-7 w-7" : "h-6 w-6"} />
    </span>
  );

  const folder = useRef<HTMLDivElement>(null);
  const burstHost = useRef<HTMLSpanElement>(null);
  const bursts = useRef<Animation[]>([]);

  useEffect(() => () => bursts.current.forEach((animation) => animation.cancel()), []);

  function popFolder() {
    const host = burstHost.current;
    const element = folder.current;
    if (!host || !element) return;

    bursts.current.forEach((animation) => animation.cancel());
    bursts.current = createReleaseBurst(host, -Math.PI / 2, element.offsetWidth * .35);
  }
  return (
    <div ref={folder} className={`${styles.folder} group`}>
      <div className={styles.backingPaper} aria-hidden="true" />
      <div key={`${member.year}:${member.id}`} className={`${styles.paper} text-center`} data-flip={flipDirection}>
        <div
          className={`relative mx-auto mb-3 flex aspect-square max-w-full items-center justify-center overflow-hidden rounded-md border border-primary/15 ${isLarge ? "w-44 bg-primary/10" : "w-32 bg-muted"}`}
        >
          {photo ? (
            <CardImage
              {...photo}
              alt={member.name}
              loading="lazy"
              decoding="async"
              width={photoSize}
              height={photoSize}
              fallback={fallback}
              skeletonClassName="rounded-none"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
            />
          ) : fallback}
        </div>
        <h4 className={`break-words font-semibold leading-snug text-foreground ${isLarge ? "text-lg" : "text-base"}`}>
          {member.name}
        </h4>
        <p className="mt-1 break-words text-sm leading-snug text-muted-foreground">
          {member.title}
        </p>
      </div>
      <span ref={burstHost} className={styles.burstHost} aria-hidden="true" />
      <button
        type="button"
        className={styles.folderButton}
        aria-label={`Pop ${member.name}'s folder`}
        onClick={popFolder}
      />
    </div>
  );
});
