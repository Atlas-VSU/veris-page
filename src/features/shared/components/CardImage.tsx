"use client";

import { useCallback, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./ui/skeleton";

type CardImageProps = Omit<ComponentProps<"img">, "src" | "alt" | "onLoad" | "onError" | "ref"> & {
  src: string;
  alt: string;
  fallback?: ReactNode;
  skeletonClassName?: string;
  imageRef?: RefObject<HTMLImageElement | null>;
  onError?: () => void;
  showImmediately?: boolean;
  containerClassName?: string;
  containerHidden?: boolean;
};

export function CardImage(props: CardImageProps) {
  return <CardImageContent key={props.src} {...props} />;
}

function CardImageContent({
  src, alt, fallback, skeletonClassName, className, imageRef, onError,
  showImmediately = false, containerClassName, containerHidden, ...imageProps
}: CardImageProps) {
  const [status, setStatus] = useState<"checking" | "loading" | "loaded" | "failed">(showImmediately ? "checking" : "loading");
  const notifiedFailure = useRef(false);
  const fail = useCallback(() => {
    if (notifiedFailure.current) return;
    notifiedFailure.current = true;
    setStatus("failed");
    onError?.();
  }, [onError]);
  const attachImage = useCallback((image: HTMLImageElement | null) => {
    if (imageRef) imageRef.current = image;
    if (!image) return;
    if (!image.complete) setStatus("loading");
    else if (image.naturalWidth) setStatus("loaded");
    else fail();
  }, [imageRef, fail]);

  const loading = status === "loading";
  const content = status === "failed" ? fallback : (
    <>
      {loading && (
        <Skeleton aria-hidden="true" className={cn("absolute inset-0 rounded-[inherit] bg-primary/15 pointer-events-none", skeletonClassName)} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...imageProps}
        ref={attachImage}
        src={src}
        alt={alt}
        onLoad={() => setStatus("loaded")}
        onError={fail}
        aria-hidden={loading && !showImmediately ? true : imageProps["aria-hidden"]}
        className={cn(className, loading && !showImmediately && "opacity-0")}
      />
    </>
  );

  if (containerClassName) {
    return <span className={containerClassName} aria-hidden={containerHidden} aria-busy={loading}>{content}</span>;
  }
  return content;
}
