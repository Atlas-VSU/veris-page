"use client";

import type { ComponentProps, ReactNode } from "react";
import { X } from "lucide-react";
import { DialogClose, DialogContent } from "./ui/dialog";
import { cutoutPaths } from "./cutoutPaths";
import styles from "./OrganicDialog.module.css";
import paletteStyles from "./Artwork.module.css";

type OrganicDialogProps = Pick<ComponentProps<typeof DialogContent>, "initialFocus" | "finalFocus" | "onKeyDown"> & {
  layout?: "standard" | "wide" | "media";
  artwork?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
};

export function OrganicDialog({
  layout = "standard",
  artwork,
  actions,
  children,
  ...props
}: OrganicDialogProps) {
  return (
    <DialogContent
      {...props}
      unstyled
      showCloseButton={false}
      overlayClassName={styles.backdrop}
      className={`${styles.panel} ${paletteStyles.palette}`}
      data-veris-dialog=""
      data-layout={layout}
    >
      <DialogClose className={styles.close} aria-label="Close">
        <X size={22} aria-hidden="true" />
      </DialogClose>
      <div className={styles.body}>
        {artwork}
        {children}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </DialogContent>
  );
}

export function DialogArtwork({ confirmed = false }: { confirmed?: boolean }) {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <svg className={styles.flower} viewBox="0 0 100 100">
        <path d={cutoutPaths.flower} />
      </svg>
      <svg className={styles.ticket} viewBox="0 0 100 100">
        <path d={cutoutPaths.ticket} fillRule="evenodd" />
        {confirmed && (
          <g className={styles.stamp}>
            <circle cx="40" cy="50" r="22" fill="var(--background)" />
            <path d="m29 50 8 8 15-18" fill="none" stroke="var(--green)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
      <svg className={styles.star} viewBox="0 0 100 100">
        <path d={cutoutPaths.star} />
      </svg>
    </div>
  );
}
