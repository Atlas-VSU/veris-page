"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogArtwork, DialogTitle, OrganicDialog } from "@/features/shared";
import { ServiceImage } from "./ServiceImage";
import type { FeaturedPlatformModalProps } from "../entities/services.entities";

export function FeaturedPlatformModal({
  isOpen,
  onClose,
  photoUrl,
  onNext,
  onPrev,
  hasMultiplePhotos,
  onPhotoError,
}: FeaturedPlatformModalProps) {
  const navigation = hasMultiplePhotos && (
    <div className="flex items-center justify-center gap-4">
      <button
        type="button"
        aria-label="Previous image"
        onClick={onPrev}
        className="size-11 grid place-items-center rounded-full bg-primary text-primary-foreground hover:bg-foreground shadow-soft cursor-pointer"
      >
        <ChevronLeft aria-hidden="true" className="size-6" />
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={onNext}
        className="size-11 grid place-items-center rounded-full bg-primary text-primary-foreground hover:bg-foreground shadow-soft cursor-pointer"
      >
        <ChevronRight aria-hidden="true" className="size-6" />
      </button>
    </div>
  );
  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <OrganicDialog
        layout="media"
        artwork={<DialogArtwork />}
        actions={navigation}
        onKeyDown={(event) => {
          if (!hasMultiplePhotos) return;
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            onPrev();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            onNext();
          }
        }}
      >
        <DialogTitle className="sr-only">Featured platform viewer</DialogTitle>
        {photoUrl && (
          <ServiceImage
            src={photoUrl}
            onError={() => onPhotoError(photoUrl)}
            alt="Platform Mockup Full"
            className="relative block w-full aspect-video max-h-[max(120px,calc(100dvh-212px))] overflow-hidden rounded-2xl bg-muted"
          />
        )}
      </OrganicDialog>
    </Dialog>
  );
}
