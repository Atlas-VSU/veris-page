"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import styles from "./Home.module.css";

// Each cutout uses the same 100-unit artboard.
export const shapes = {
  flower:
    "M50 18C66-14 92 8 78 29C111 23 102 62 82 60C107 86 71 102 61 80C59 111 21 102 32 77C2 95-7 57 16 54C-12 35 14 9 32 27C24-1 49-6 50 18Z",
  heart: "M50 95Q-17 52 8 18Q29-7 50 22Q76-7 94 23Q110 54 50 95Z",
  check: "M8 51Q-2 39 10 30Q19 24 30 34L44 50L76 8Q86-2 96 8Q105 17 95 31L55 89Q44 103 32 85Z",
  person: "M50 46A22 22 0 1 1 51 46Q92 47 96 83Q98 95 84 95H15Q1 95 4 82Q8 48 50 46Z",
  ticket:
    "M10 14H90Q98 14 98 22V38A12 12 0 0 0 98 62V78Q98 86 90 86H10Q2 86 2 78V62A12 12 0 0 0 2 38V22Q2 14 10 14ZM68 22h4v12h-4ZM68 44h4v12h-4ZM68 66h4v12h-4Z",
  seal: "M50 1L63 10L79 9L84 25L97 34L93 50L97 66L84 75L79 91L63 90L50 99L37 90L21 91L16 75L3 66L7 50L3 34L16 25L21 9L37 10ZM50 30A20 20 0 1 0 50.1 30Z",
  chat: "M5 29Q4 9 28 9H74Q96 9 96 32V85Q94 99 82 88L66 73H27Q5 73 5 51Z",
  oval: "M4 42C12 11 91 7 97 47C105 91 0 97 4 42Z",
  arrow:
    "M12 61Q0 58 6 45Q9 39 23 39L61 40L40 17Q34 9 42 4Q49 0 59 7L95 40Q105 50 94 61L56 94Q44 103 38 93Q34 87 42 78L61 60Z",
  steps:
    "M3 73Q2 53 23 52L34 53V43Q35 22 56 30L66 35V21Q67 2 83 4Q98 5 97 24V77Q97 99 77 96Q65 95 63 84Q44 108 32 84Q7 102 3 73Z",
  star: "M7 15Q2 3 16 7L49 20L83 6Q98 0 94 16L81 49L94 83Q98 99 82 93L50 81L16 94Q0 99 7 82L20 50Z",
};

type Cutout = [keyof typeof shapes, string, number, number, number, number];
// Shape, ink, horizontal and vertical center, width in percent, rotation.
const left: Cutout[] = [
  ["flower", "gold", 19, 13, 25, 12],
  ["steps", "red", 49, 24, 24, -14],
  ["person", "green", 12, 42, 25, -27],
  ["flower", "sage", 82, 34, 24, 13],
  ["heart", "gold", 49, 54, 24, -15],
  ["seal", "blue", 81, 62, 23, 12],
  ["oval", "sky", 17, 67, 31, -23],
  ["ticket", "red", 19, 89, 29, -12],
  ["seal", "clay", 55, 85, 24, 18],
  ["star", "green", 3, 80, 15, 18],
];
const right: Cutout[] = [
  ["arrow", "gold", 17, 33, 28, 32],
  ["person", "red", 45, 16, 21, -13],
  ["ticket", "gold", 79, 15, 23, 17],
  ["seal", "clay", 42, 43, 22, 6],
  ["oval", "sky", 73, 40, 25, -35],
  ["flower", "green", 17, 64, 25, 9],
  ["chat", "sage", 75, 64, 31, -11],
  ["person", "blue", 43, 81, 22, 14],
  ["star", "red", 77, 86, 22, -8],
  ["check", "green", 98, 33, 18, 10],
];

export function HeroBlobs({ side }: { side: "left" | "right" }) {
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  function move(e: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const x = e.clientX - start.x,
      y = e.clientY - start.y;
    const distance = Math.hypot(x, y);
    if (distance >= 4) dragged.current = true;
    const ratio = 52 / Math.max(52, distance);
    e.currentTarget.style.setProperty("--pull", `${x * ratio}px ${y * ratio}px`);
  }
  function release(button: HTMLButtonElement) {
    drag.current = null;
    button.style.removeProperty("--pull");
  }
  return (
    <div className={styles[side]}>
      {(side === "left" ? left : right).map(([shape, ink, x, y, size, angle], i) => (
        <button
          key={i}
          type="button"
          tabIndex={i === 0 ? 0 : -1}
          aria-label={`Turn the ${ink} ${shape}`}
          style={
            {
              "--i": i,
              left: x + "%",
              top: y + "%",
              width: size + "%",
              color: `var(--${ink})`,
              rotate: angle + "deg",
            } as CSSProperties
          }
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            dragged.current = false;
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={move}
          onPointerCancel={(e) => release(e.currentTarget)}
          onLostPointerCapture={(e) => release(e.currentTarget)}
          onClick={(e) => {
            // Pointer capture can dispatch a click after a drag. Keyboard clicks have zero detail.
            if (e.detail && dragged.current) return;
            e.currentTarget.classList.toggle(styles.turned);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && drag.current) {
              dragged.current = true;
              release(e.currentTarget);
            }
            if (!e.key.startsWith("Arrow")) return;
            e.preventDefault();
            const buttons = Array.from(e.currentTarget.parentElement!.querySelectorAll("button")).filter(
              (b) => b.offsetWidth,
            );
            const step = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : -1;
            buttons[(i + step + buttons.length) % buttons.length].focus();
          }}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path fill="currentColor" fillRule="evenodd" d={shapes[shape]} />
          </svg>
        </button>
      ))}
    </div>
  );
}
