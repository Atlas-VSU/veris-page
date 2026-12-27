"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { createReleaseBurst } from "../utils/releaseBurst";
import { releaseOnEscape } from "../utils/releaseOnEscape";
import { prefersReducedMotion } from "../utils/reducedMotion";
import { useInView } from "./useInView";

type Pull = {
  button: HTMLButtonElement;
  id: number;
  startX: number;
  startY: number;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  inverse: DOMMatrix;
};

function paper(button: HTMLButtonElement) {
  return button.querySelector<HTMLElement>("[data-paper]")!;
}

function pullTransform(x: number, y: number, lift: number, stretch = 0) {
  const distance = Math.hypot(x, y);
  const direction = (Math.atan2(y, x) * 180) / Math.PI;
  const lean = (x / Math.max(distance, 1)) * Math.min(8, (distance * 8) / 52);
  return `translate(${x}px, ${y}px) rotate(${lean}deg) scale(${lift}) rotate(${direction}deg) scaleX(${1 + stretch}) rotate(${-direction}deg)`;
}

export function useDraggableCutouts(compact: boolean, turnedClass: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const visible = useInView(containerRef, { initial: true });
  const drag = useRef<Pull | null>(null);
  const dragged = useRef(false);
  const animations = useRef(new Map<HTMLButtonElement, Animation[]>());

  function clearAnimations(button: HTMLButtonElement) {
    animations.current.get(button)?.forEach((animation) => animation.cancel());
    animations.current.delete(button);
    delete button.dataset.settling;
  }

  const release = useCallback(
    (button: HTMLButtonElement, cancelled: boolean) => {
      const start = drag.current;
      if (!start || start.button !== button) return;
      drag.current = null;
      if (cancelled) dragged.current = true;
      const element = paper(button);
      const currentTransform = getComputedStyle(element).transform;
      delete button.dataset.held;
      element.style.transform = "";

      if (prefersReducedMotion()) return;
      const distance = Math.hypot(start.x, start.y);
      const rebound = dragged.current && !cancelled && distance >= 4;
      const back = Math.min(distance / 52, 1);
      const ux = start.x / Math.max(distance, 1);
      const uy = start.y / Math.max(distance, 1);
      const frames = rebound
        ? [
            { transform: currentTransform, offset: 0, easing: "cubic-bezier(.2,.8,.3,1)" },
            { transform: pullTransform(0, 0, 1, -0.04 * back), offset: 0.29 },
            { transform: pullTransform(-ux * 10 * back, -uy * 10 * back, 1), offset: 0.43 },
            { transform: pullTransform(ux * 3 * back, uy * 3 * back, 1), offset: 0.72 },
            { transform: "none", offset: 1 },
          ]
        : [{ transform: currentTransform }, { transform: "none" }];

      button.dataset.settling = "";
      const animation = element.animate(frames, {
        duration: rebound ? 490 : 160,
        easing: rebound ? "linear" : "ease-out",
      });

      const running = [animation];
      const burstThreshold = compact ? 14 : 24;
      if (rebound && distance > burstThreshold) {
        const direction = Math.atan2(-uy, -ux);
        running.push(...createReleaseBurst(button, direction, button.offsetWidth));
      }
      animations.current.set(button, running);
      animation.onfinish = () => {
        if (animations.current.get(button)?.[0] !== animation) return;
        animations.current.delete(button);
        delete button.dataset.settling;
      };
    },
    [compact],
  );

  useEffect(() => {
    const running = animations.current;
    const onEscape = (event: globalThis.KeyboardEvent) => {
      const active = drag.current;
      if (event.key !== "Escape" || !active) return;
      release(active.button, true);
      releaseOnEscape(active.button, active.id);
    };
    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("keydown", onEscape);
      running.forEach((group) => group.forEach((animation) => animation.cancel()));
      running.clear();
    };
  }, [release]);

  function onPointerDown(event: PointerEvent<HTMLButtonElement>, angle: number) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    const button = event.currentTarget;
    const element = paper(button);
    const previous = new DOMMatrix(getComputedStyle(element).transform);
    clearAnimations(button);
    button.dataset.held = "";
    const rest = new DOMMatrix(getComputedStyle(button).transform);
    const inverse = new DOMMatrix()
      .rotate(angle)
      .multiply(new DOMMatrix([rest.a, rest.b, rest.c, rest.d, 0, 0]))
      .inverse();
    element.style.transform = pullTransform(
      previous.e,
      previous.f,
      prefersReducedMotion() ? 1 : 1.06,
    );
    dragged.current = false;
    drag.current = {
      button,
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      baseX: previous.e,
      baseY: previous.f,
      x: previous.e,
      y: previous.f,
      inverse,
    };
    button.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.startX;
    const dy = event.clientY - start.startY;
    if (Math.hypot(dx, dy) >= 4) dragged.current = true;
    if (!dragged.current) return;
    const local = start.inverse.transformPoint({ x: dx, y: dy });
    const x = start.baseX + local.x;
    const y = start.baseY + local.y;
    const distance = Math.hypot(x, y);
    const limit = compact ? 30 : 52;
    const ratio = limit / Math.max(limit, distance);
    start.x = x * ratio;
    start.y = y * ratio;
    paper(start.button).style.transform = prefersReducedMotion()
      ? `translate(${start.x}px, ${start.y}px)`
      : pullTransform(start.x, start.y, 1.06, Math.min(distance / 52, 1) * 0.05);
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id === event.pointerId) release(event.currentTarget, false);
  }

  function onPointerCancel(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id === event.pointerId) release(event.currentTarget, true);
  }

  function onClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (event.detail && dragged.current) {
      dragged.current = false;
      return;
    }
    event.currentTarget.classList.toggle(turnedClass);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const buttons = Array.from(
      event.currentTarget.parentElement?.querySelectorAll("button") ?? [],
    ).filter((b) => b.offsetWidth > 0);
    if (!buttons.length) return;
    const currentIndex = buttons.indexOf(event.currentTarget);
    if (currentIndex === -1) return;
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    buttons[(currentIndex + step + buttons.length) % buttons.length].focus();
  }

  return {
    containerRef,
    visible,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onClick,
    onKeyDown,
  };
}
