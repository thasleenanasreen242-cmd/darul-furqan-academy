"use client";

import { useEffect, useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

/** Local pointer lighting and restrained 3D perspective, without turning
 * informational cards into links or running an idle animation loop. */
export default function GlowCard({ className, children }: { className: string; children: ReactNode }) {
  const shell = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const point = useRef({ x: 50, y: 30 });

  function move(event: PointerEvent<HTMLDivElement>) {
    const el = shell.current;
    if (!el || event.pointerType === "touch" ||
        !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const box = el.getBoundingClientRect();
    point.current = {
      x: Math.max(0, Math.min(100, (event.clientX - box.left) / Math.max(1, box.width) * 100)),
      y: Math.max(0, Math.min(100, (event.clientY - box.top) / Math.max(1, box.height) * 100)),
    };
    if (frame.current) return;
    frame.current = window.requestAnimationFrame(() => {
      frame.current = 0;
      const { x, y } = point.current;
      el.style.setProperty("--card-light-x", `${x}%`);
      el.style.setProperty("--card-light-y", `${y}%`);
      el.style.setProperty("--card-tilt-x", `${((50 - y) / 50 * 6).toFixed(2)}deg`);
      el.style.setProperty("--card-tilt-y", `${((x - 50) / 50 * 7).toFixed(2)}deg`);
      el.dataset.glowActive = "true";
    });
  }

  function reset() {
    if (frame.current) window.cancelAnimationFrame(frame.current);
    frame.current = 0;
    const el = shell.current;
    if (!el) return;
    delete el.dataset.glowActive;
    el.style.removeProperty("--card-tilt-x");
    el.style.removeProperty("--card-tilt-y");
    el.style.removeProperty("--card-light-x");
    el.style.removeProperty("--card-light-y");
  }

  useEffect(() => {
    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sync = () => { if (!motion.matches) reset(); };
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div ref={shell} className="glow-card-shell" onPointerMove={move}
      onPointerLeave={reset} onPointerCancel={reset}>
      <article className={`${className} glow-card`}>{children}</article>
    </div>
  );
}
