"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

type ImageStatus = "checking" | "loading" | "loaded" | "failed";

type UseCardImageOptions = {
  src: string;
  fallbackSrc?: string;
  showImmediately?: boolean;
  imageRef?: RefObject<HTMLImageElement | null>;
  onError?: () => void;
};

export function useCardImage({
  src,
  fallbackSrc,
  showImmediately = false,
  imageRef,
  onError,
}: UseCardImageOptions) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [status, setStatus] = useState<ImageStatus>(showImmediately ? "checking" : "loading");
  const activeSrcRef = useRef(src);
  const notifiedFailure = useRef(false);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const handleError = useCallback(() => {
    if (fallbackSrc && activeSrcRef.current !== fallbackSrc) {
      activeSrcRef.current = fallbackSrc;
      setActiveSrc(fallbackSrc);
      setStatus(showImmediately ? "checking" : "loading");
      return;
    }
    if (notifiedFailure.current) return;
    notifiedFailure.current = true;
    setStatus("failed");
    onErrorRef.current?.();
  }, [fallbackSrc, showImmediately]);

  const handleLoad = useCallback(() => {
    setStatus("loaded");
  }, []);

  const attachImage = useCallback(
    (image: HTMLImageElement | null) => {
      if (imageRef) imageRef.current = image;
      if (!image) return;
      if (!image.complete) {
        setStatus("loading");
      } else if (image.naturalWidth) {
        setStatus("loaded");
      } else if (image.loading !== "lazy") {
        handleError();
      }
    },
    [imageRef, handleError],
  );

  return {
    activeSrc,
    status,
    loading: status === "loading",
    attachImage,
    handleLoad,
    handleError,
  };
}
