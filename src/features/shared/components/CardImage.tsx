"use client";

import { cn } from "@/lib/utils";
import type { CardImageProps } from "../entities/shared.types";
import { useCardImage } from "../hooks/useCardImage";
import { Skeleton } from "./ui/skeleton";

export function CardImage(props: CardImageProps) {
  return <CardImageInner key={`${props.src}|${props.fallbackSrc ?? ""}`} {...props} />;
}

function CardImageInner({
  src,
  fallbackSrc,
  alt,
  fallback,
  skeletonClassName,
  className,
  imageRef,
  onError,
  showImmediately = false,
  containerClassName,
  containerHidden,
  ...imageProps
}: CardImageProps) {
  const { activeSrc, status, loading, attachImage, handleLoad, handleError } = useCardImage({
    src,
    fallbackSrc,
    showImmediately,
    imageRef,
    onError,
  });

  const placeholder =
    imageProps.loading === "lazy" ? (
      <span
        aria-hidden="true"
        className={cn(
          "block absolute inset-0 rounded-[inherit] bg-primary/15 pointer-events-none",
          skeletonClassName,
        )}
      />
    ) : (
      <Skeleton
        aria-hidden="true"
        className={cn(
          "absolute inset-0 rounded-[inherit] bg-primary/15 pointer-events-none",
          skeletonClassName,
        )}
      />
    );

  const content =
    status === "failed" ? (
      fallback
    ) : (
      <>
        {loading && placeholder}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...imageProps}
          ref={attachImage}
          src={activeSrc}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          aria-hidden={loading && !showImmediately ? true : imageProps["aria-hidden"]}
          className={cn(className, loading && !showImmediately && "opacity-0")}
        />
      </>
    );

  if (containerClassName) {
    return (
      <span className={containerClassName} aria-hidden={containerHidden} aria-busy={loading}>
        {content}
      </span>
    );
  }
  return content;
}
