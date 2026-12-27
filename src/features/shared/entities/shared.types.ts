import type { ComponentProps, ReactNode, RefObject } from "react";

export interface YearSelectProps {
  value: string;
  years: string[];
  onChange: (year: string) => void;
  className?: string;
}

export type CardImageProps = Omit<
  ComponentProps<"img">,
  "src" | "alt" | "onLoad" | "onError" | "ref"
> & {
  src: string;
  fallbackSrc?: string;
  alt: string;
  fallback?: ReactNode;
  skeletonClassName?: string;
  imageRef?: RefObject<HTMLImageElement | null>;
  onError?: () => void;
  showImmediately?: boolean;
  containerClassName?: string;
  containerHidden?: boolean;
};

export type CutoutSide = "left" | "right";
