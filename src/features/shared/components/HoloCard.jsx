"use client";

import { CardImage } from "./CardImage";
import { useHoloCard } from "../hooks/useHoloCard";
import "./HoloCard.css";

export function HoloCard({
  image,
  backImage = undefined,
  alt = "",
  preset = "bursts",
  intensity = 0.85,
  scale = 1,
  edgeSparkle = 0.8,
  frame = 4,
  glare = 0.5,
  foilColor = "#e2e6ec",
  width = 320,
  radius = 14,
  tiltMax = 14,
  hoverScale = 1.04,
  idle = true,
  shadow = true,
  className = "",
  style = undefined,
}) {
  const {
    rootRef,
    rotorRef,
    shadowRef,
    canvasRef,
    imageRef,
    ratio,
    ready,
    flipped,
    flippable,
    track,
    leave,
    toggle,
  } = useHoloCard({
    image,
    backImage,
    preset,
    intensity,
    scale,
    edgeSparkle,
    frame,
    glare,
    foilColor,
    radius,
    tiltMax,
    hoverScale,
    idle,
  });

  return (
    <div
      ref={rootRef}
      className={`holo-card${className ? ` ${className}` : ""}`}
      role={flippable ? "button" : "img"}
      tabIndex={flippable ? 0 : undefined}
      aria-label={alt || undefined}
      aria-pressed={flippable ? flipped : undefined}
      data-ready={ready ? "" : undefined}
      data-flippable={flippable ? "" : undefined}
      onPointerEnter={track}
      onPointerMove={track}
      onPointerDown={track}
      onPointerUp={(e) => {
        if (e.pointerType === "touch") leave(e);
      }}
      onPointerLeave={leave}
      onPointerCancel={leave}
      onClick={toggle}
      onKeyDown={(e) => {
        if (!flippable || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        if (!e.repeat) toggle();
      }}
      style={{
        "--hc-w": `${width}px`,
        "--hc-ratio": ratio,
        "--hc-radius": `${radius}px`,
        ...style,
      }}
    >
      {shadow ? <span ref={shadowRef} className="holo-card__shadow" aria-hidden="true" /> : null}
      <div ref={rotorRef} className="holo-card__rotor">
        <div className="holo-card__face holo-card__face--front">
          {image ? (
            <CardImage
              imageRef={imageRef}
              src={image}
              alt=""
              draggable={false}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              showImmediately
            />
          ) : null}
          <canvas ref={canvasRef} />
        </div>
        {flippable ? (
          <div className="holo-card__face holo-card__face--back">
            <CardImage src={backImage} alt="" draggable={false} showImmediately />
          </div>
        ) : null}
      </div>
    </div>
  );
}
