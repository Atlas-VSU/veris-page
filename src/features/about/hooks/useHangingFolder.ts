import { useEffect, useRef, useState } from "react";
import { clipClickWindow, nextClipClick } from "../utils/folderMotion";

export type FolderPhase = "idle" | "dropping" | "hidden" | "returning";

export function useHangingFolder() {
  const [phase, setPhase] = useState<FolderPhase>("idle");
  const [clicks, setClicks] = useState({ count: 0, time: 0 });
  const slotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!clicks.count) return;
    const timer = window.setTimeout(() => setClicks({ count: 0, time: 0 }), clipClickWindow);
    return () => window.clearTimeout(timer);
  }, [clicks]);

  useEffect(() => {
    if (phase !== "hidden") return;
    const timer = window.setTimeout(() => setPhase("returning"), 3000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "dropping" && phase !== "returning") return;

    let active = true;
    function finish() {
      if (!active) return;
      active = false;
      setPhase(phase === "dropping" ? "hidden" : "idle");
    }

    const animations = slotRef.current?.getAnimations?.();
    if (animations?.length) {
      void Promise.allSettled(animations.map((animation) => animation.finished)).then(finish);
    }
    const timeout = window.setTimeout(finish, phase === "dropping" ? 700 : 500);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [phase]);

  function activateClip() {
    if (phase !== "idle") return;

    const next = nextClipClick(clicks, performance.now());
    if (next.count === 3) {
      setClicks({ count: 0, time: 0 });
      setPhase("dropping");
    } else {
      setClicks(next);
    }
  }

  return { phase, clickCount: clicks.count, slotRef, activateClip };
}
