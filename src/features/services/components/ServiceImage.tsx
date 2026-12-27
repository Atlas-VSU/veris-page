"use client";

import { CardImage, getOptimizedImageSources } from "@/features/shared";

type ServiceImageProps = {
  src: string;
  alt: string;
  onError: () => void;
  className: string;
  hidden?: boolean;
};

export function ServiceImage({ src, alt, onError, className, hidden }: ServiceImageProps) {
  const imageSources = getOptimizedImageSources(src, 960, { fit: "inside" });

  return (
    <CardImage
      src={imageSources.src}
      fallbackSrc={imageSources.fallbackSrc}
      alt={alt}
      onError={onError}
      containerClassName={className}
      containerHidden={hidden}
      skeletonClassName="bg-border/50"
      className="absolute inset-0 size-full object-contain rounded-[inherit] motion-safe:transition-opacity motion-safe:duration-200"
    />
  );
}
