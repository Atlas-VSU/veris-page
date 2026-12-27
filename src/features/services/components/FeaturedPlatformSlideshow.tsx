"use client";

import { Maximize2 } from "lucide-react";
import { ServiceImage } from "./ServiceImage";
import type { FeaturedPlatformSlideshowProps } from "../entities/services.entities";

export function FeaturedPlatformSlideshow({ photos, currentSlideIndex, onOpenModal, onPhotoError }: FeaturedPlatformSlideshowProps) {
  if (!photos.length) return null;
  return (
    <button
      type="button"
      aria-label="Open featured platform viewer"
      aria-haspopup="dialog"
      className="block w-full min-w-0 md:flex-1 rounded-2xl border border-primary/15 bg-card p-3 sm:p-4 shadow-soft cursor-pointer group"
      onClick={(event) => {
        event.currentTarget.focus();
        onOpenModal();
      }}
    >
      <span className="relative block aspect-video overflow-hidden rounded-xl bg-muted/60">
        {photos.map((imgUrl, index) => (
          <ServiceImage
            key={imgUrl}
            src={imgUrl}
            alt={`Platform Mockup ${index + 1}`}
            hidden={index !== currentSlideIndex}
            onError={() => onPhotoError(imgUrl)}
            className={`absolute inset-0 block w-full h-full motion-safe:transition-opacity motion-safe:duration-700 ${index === currentSlideIndex ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </span>
      <span className="relative flex items-center justify-center min-h-10 pt-3">
        {photos.length > 1 && (
          <span className="flex flex-wrap items-center justify-center gap-2 px-10" aria-hidden="true">
            {photos.map((_, index) => (
              <span key={index} className={`size-2.5 rounded-full border border-primary ${index === currentSlideIndex ? "bg-primary" : "bg-transparent"}`} />
            ))}
          </span>
        )}
        <span className="absolute right-0 bottom-0 grid size-9 place-items-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <Maximize2 size={17} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
