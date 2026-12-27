import { useCallback, useEffect, useRef } from "react";
import { createReleaseBurst } from "@/features/shared";

export function useFolderBurst() {
  const folderRef = useRef<HTMLDivElement>(null);
  const burstHostRef = useRef<HTMLSpanElement>(null);
  const burstsRef = useRef<Animation[]>([]);

  useEffect(
    () => () => {
      burstsRef.current.forEach((animation) => animation.cancel());
    },
    [],
  );

  const popFolder = useCallback(() => {
    const host = burstHostRef.current;
    const element = folderRef.current;
    if (!host || !element) return;

    burstsRef.current.forEach((animation) => animation.cancel());
    burstsRef.current = createReleaseBurst(host, -Math.PI / 2, element.offsetWidth * 0.35);
  }, []);

  const handleCardClick = useCallback(() => {
    if (window.getSelection()?.toString()) return;
    popFolder();
  }, [popFolder]);

  return { folderRef, burstHostRef, popFolder, handleCardClick };
}
