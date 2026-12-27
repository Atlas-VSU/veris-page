"use client";

import { useCallback, useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { createReleaseBurst, prefersReducedMotion, releaseOnEscape } from "@/features/shared";

type LetterDrag = {
  button: HTMLButtonElement;
  id: number;
  startX: number;
  startY: number;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  moved: boolean;
  inverse: DOMMatrix;
};

function letterTransform(x: number, y: number) {
  return `translate(${x}px, ${y}px) rotate(${x * 0.2}deg)`;
}

export function useEnvelopeDrag() {
  const envelope = useRef<HTMLDivElement>(null);
  const paper = useRef<SVGGElement>(null);
  const drag = useRef<LetterDrag | null>(null);
  const animations = useRef<Animation[]>([]);

  const clearAnimations = useCallback(() => {
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
  }, []);

  const settle = useCallback(
    (x: number, y: number, cancelled: boolean) => {
      const host = envelope.current;
      const element = paper.current;
      if (!host || !element) return;
      const current = getComputedStyle(element).transform;
      delete host.dataset.held;
      element.style.transform = "";
      if (prefersReducedMotion()) return;

      const distance = Math.hypot(x, y);
      const rebound = !cancelled && distance >= 4;
      const back = Math.min(distance / 90, 1);
      const ux = x / Math.max(distance, 1);
      const uy = y / Math.max(distance, 1);
      const animation = element.animate(
        rebound
          ? [
              { transform: current, offset: 0, easing: "cubic-bezier(.2,.8,.3,1)" },
              { transform: "scaleY(.97)", offset: 0.29 },
              { transform: letterTransform(-ux * 10 * back, -uy * 10 * back), offset: 0.43 },
              { transform: letterTransform(ux * 3 * back, uy * 3 * back), offset: 0.72 },
              { transform: "none", offset: 1 },
            ]
          : [{ transform: current }, { transform: "none" }],
        { duration: rebound ? 490 : 160, easing: rebound ? "linear" : "ease-out" },
      );

      animations.current = [animation];
      if (rebound && y < -36) {
        animations.current.push(...createReleaseBurst(host, -Math.PI / 2, host.offsetWidth * 0.45));
      }
      animation.onfinish = () => {
        if (animations.current[0] === animation) clearAnimations();
      };
    },
    [clearAnimations],
  );

  const release = useCallback(
    (cancelled: boolean) => {
      const start = drag.current;
      if (!start) return;
      drag.current = null;
      settle(start.x, start.y, cancelled || !start.moved);
    },
    [settle],
  );

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const active = drag.current;
      if (active) {
        release(true);
        releaseOnEscape(active.button, active.id);
      } else if (
        animations.current.length &&
        envelope.current?.contains(document.activeElement) &&
        paper.current
      ) {
        const transform = getComputedStyle(paper.current).transform;
        clearAnimations();
        paper.current.style.transform = transform;
        settle(0, 0, true);
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("keydown", onEscape);
      clearAnimations();
    };
  }, [clearAnimations, release, settle]);

  function grab(event: PointerEvent<HTMLButtonElement>) {
    const element = paper.current;
    const host = envelope.current;
    if (!event.isPrimary || event.button !== 0 || drag.current || !element || !host) return;
    const matrix =
      element.parentElement instanceof SVGGraphicsElement
        ? element.parentElement.getScreenCTM()
        : null;
    if (!matrix) return;
    const previous = new DOMMatrix(getComputedStyle(element).transform);
    clearAnimations();
    host.dataset.held = "";
    element.style.transform = letterTransform(previous.e, previous.f);
    drag.current = {
      button: event.currentTarget,
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      baseX: previous.e,
      baseY: previous.f,
      x: previous.e,
      y: previous.f,
      moved: false,
      inverse: new DOMMatrix([matrix.a, matrix.b, matrix.c, matrix.d, 0, 0]).inverse(),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    const element = paper.current;
    if (!start || start.id !== event.pointerId || !element) return;
    const dx = event.clientX - start.startX;
    const dy = event.clientY - start.startY;
    if (!start.moved && Math.hypot(dx, dy) < 4) return;
    start.moved = true;
    const local = start.inverse.transformPoint({ x: dx, y: dy });
    start.x = Math.max(-22, Math.min(22, start.baseX + local.x));
    start.y = Math.max(-90, Math.min(0, start.baseY + local.y));
    element.style.transform = prefersReducedMotion()
      ? `translate(${start.x}px, ${start.y}px)`
      : letterTransform(start.x, start.y);
  }

  function activate() {
    const element = paper.current;
    if (!element || drag.current || prefersReducedMotion()) return;
    const current = getComputedStyle(element).transform;
    clearAnimations();
    const raised = letterTransform(0, -75);
    const pull = element.animate([{ transform: current }, { transform: raised }], {
      duration: 180,
      easing: "ease-out",
      fill: "forwards",
    });
    animations.current = [pull];
    pull.onfinish = () => {
      if (animations.current[0] !== pull) return;
      element.style.transform = raised;
      pull.cancel();
      settle(0, -75, false);
    };
  }

  const handleProps = {
    onPointerDown: grab,
    onPointerMove: move,
    onPointerUp: (event: PointerEvent<HTMLButtonElement>) => {
      if (drag.current?.id !== event.pointerId) return;
      move(event);
      release(false);
    },
    onPointerCancel: (event: PointerEvent<HTMLButtonElement>) => {
      if (drag.current?.id === event.pointerId) release(true);
    },
    onLostPointerCapture: (event: PointerEvent<HTMLButtonElement>) => {
      if (drag.current?.id === event.pointerId) release(true);
    },
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      if (event.detail === 0) activate();
    },
  };

  return { envelope, paper, handleProps };
}
