import { useCallback, useEffect, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { prefersReducedMotion, releaseOnEscape } from "@/features/shared";
import { spring } from "../utils/folderMotion";

type Motion = { sag: number; angle: number };

type Drag = {
  id: number;
  x: number;
  y: number;
  base: Motion;
  velocity: Motion;
  lastTime: number;
  moved: boolean;
};

const rest: Motion = { sag: 0, angle: 0 };

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function useRopeTug(memberCount: number, resetKey: string) {
  const rowRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const hangerRefs = useRef<(HTMLLIElement | null)[]>([]);
  const countRef = useRef(memberCount);
  const current = useRef<Motion>(rest);
  const pointer = useRef<Drag | null>(null);
  const animation = useRef(0);

  const apply = useCallback((next: Motion, active: boolean) => {
    current.current = next;
    rowRef.current?.toggleAttribute("data-tugging", active);
    pathRef.current?.setAttribute("d", `M 2 17 Q 500 ${17 + next.sag * 2} 998 17`);

    const count = countRef.current;
    for (let index = 0; index < count; index++) {
      const element = hangerRefs.current[index];
      if (!element) continue;

      if (!active) {
        element.style.transform = "";
        element.style.willChange = "";
        continue;
      }

      const position = (index + 0.5) / count;
      const weight = 4 * position * (1 - position);
      element.style.willChange = "transform";
      element.style.transform = `translateY(${next.sag * weight}px) rotate(${next.angle * weight}deg)`;
    }
  }, []);

  useEffect(() => {
    cancelAnimationFrame(animation.current);
    pointer.current = null;
    apply(rest, false);
    countRef.current = memberCount;
    hangerRefs.current.length = memberCount;
  }, [memberCount, resetKey, apply]);

  useEffect(
    () => () => {
      cancelAnimationFrame(animation.current);
      pointer.current = null;
    },
    [],
  );

  const settle = useCallback(
    (velocity: Motion = rest) => {
      cancelAnimationFrame(animation.current);
      const from = current.current;

      if (
        prefersReducedMotion() ||
        (from.sag === 0 && from.angle === 0 && velocity.sag === 0 && velocity.angle === 0)
      ) {
        apply(rest, false);
        return;
      }

      const started = performance.now();
      const sagVelocity = clamp(velocity.sag, -360, 360);
      const angularVelocity = clamp(velocity.angle, -100, 100);

      function frame(now: number) {
        const time = (now - started) / 1000;
        const sag = spring(from.sag, sagVelocity, time, 19, 0.33);
        const angle = spring(from.angle, angularVelocity, time, 11, 0.32);

        if (time >= 1.8) {
          apply(rest, false);
          return;
        }

        apply(
          { sag: clamp(sag, -16, 44), angle: clamp(angle, -12, 12) },
          true,
        );
        animation.current = requestAnimationFrame(frame);
      }

      animation.current = requestAnimationFrame(frame);
    },
    [apply],
  );

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      if (pointer.current || event.button !== 0 || prefersReducedMotion()) return;
      cancelAnimationFrame(animation.current);
      pointer.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        base: current.current,
        velocity: rest,
        lastTime: performance.now(),
        moved: false,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
      apply(current.current, true);
    },
    [apply],
  );

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      const drag = pointer.current;
      if (drag?.id !== event.pointerId) return;

      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      const now = performance.now();
      const elapsed = Math.max((now - drag.lastTime) / 1000, 0.008);
      const reduced = prefersReducedMotion();
      const next = {
        sag: clamp(drag.base.sag + dy + Math.abs(dx) * 0.12, -16, 44),
        angle: reduced ? 0 : clamp(drag.base.angle + dx * 0.14 + dy * 0.06, -12, 12),
      };

      drag.velocity = {
        sag: drag.velocity.sag * 0.35 + ((next.sag - current.current.sag) / elapsed) * 0.65,
        angle: drag.velocity.angle * 0.35 + ((next.angle - current.current.angle) / elapsed) * 0.65,
      };
      drag.lastTime = now;
      drag.moved ||= Math.hypot(dx, dy) >= 4;
      apply(next, true);
    },
    [apply],
  );

  const release = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      const drag = pointer.current;
      if (drag?.id !== event.pointerId) return;
      pointer.current = null;

      if (event.type !== "pointerup") {
        settle();
        return;
      }

      if (!drag.moved) {
        settle({ sag: 240, angle: 32 });
        return;
      }

      const freshness = Math.exp(-(performance.now() - drag.lastTime) / 75);
      settle({
        sag: drag.velocity.sag * freshness,
        angle: drag.velocity.angle * freshness,
      });
    },
    [settle],
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "Escape" && pointer.current) {
        const { id } = pointer.current;
        pointer.current = null;
        releaseOnEscape(event.currentTarget, id);
        settle();
      }
    },
    [settle],
  );

  const onClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (event.detail === 0) settle({ sag: 300, angle: 42 });
    },
    [settle],
  );

  const setHangerRef = useCallback(
    (index: number, element: HTMLLIElement | null) => {
      hangerRefs.current[index] = element;
    },
    [],
  );

  return {
    rowRef,
    pathRef,
    setHangerRef,
    ropeProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: release,
      onPointerCancel: release,
      onLostPointerCapture: release,
      onKeyDown,
      onClick,
    },
  };
}
