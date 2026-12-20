"use client";

import { useState } from "react";

type ServiceImageProps = {
  src: string;
  alt: string;
  onError: () => void;
  className: string;
  hidden?: boolean;
};

export function ServiceImage(props: ServiceImageProps) {
  return <LoadedImage key={props.src} {...props} />;
}

function LoadedImage({ src, alt, onError, className, hidden }: ServiceImageProps) {
  const [ready, setReady] = useState(false);

  return (
    <span className={className} aria-hidden={hidden} aria-busy={!ready}>
      {!ready && <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] bg-border/50 motion-safe:animate-pulse" />}
      <img
        ref={(image) => {
          if (image?.complete && image.naturalWidth) setReady(true);
        }}
        src={src}
        alt={alt}
        onLoad={() => setReady(true)}
        onError={onError}
        className={"absolute inset-0 size-full object-contain rounded-[inherit] motion-safe:transition-opacity motion-safe:duration-200 " + (ready ? "opacity-100" : "opacity-0")}
      />
    </span>
  );
}
