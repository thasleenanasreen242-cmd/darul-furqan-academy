"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import SanctuaryParticleField from "./SanctuaryParticleField";

/** Tiny, deterministic particles avoid hydration mismatches and a canvas/WebGL loop. */
const dust = [
  // x%, y%, size, duration, delay, depth, drift X, drift Y
  [63, 15, 2, 19, -7, -150, 12, -35],
  [77, 8, 1, 22, -12, -230, -14, -25],
  [91, 26, 2, 24, -16, -85, 10, -31],
  [58, 38, 1, 18, -3, -200, 18, -29],
  [84, 47, 2, 21, -11, -120, -10, -38],
  [68, 62, 1, 26, -15, -240, 15, -42],
  [95, 72, 1, 19, -4, -165, -12, -24],
  [73, 83, 2, 24, -18, -80, 9, -34],
  [53, 71, 1, 22, -9, -185, -15, -28],
  [88, 15, 1, 28, -21, -260, 12, -39],
  [61, 91, 1, 23, -4, -190, -11, -33],
  [80, 33, 1, 25, -13, -210, -8, -28],
  [71, 40, 2, 29, -18, -105, 14, -32],
  [94, 51, 2, 23, -17, -145, -17, -40],
] as const;

const foregroundDust = [
  [69, 19, 2, 25, -17, 55, 19, -35],
  [89, 39, 3, 22, -10, 95, -15, -38],
  [59, 56, 2, 27, -23, 35, 13, -29],
  [94, 68, 3, 28, -8, 125, -18, -42],
  [78, 77, 2, 24, -6, 75, 14, -34],
  [64, 88, 3, 26, -15, 105, -11, -37],
] as const;

type Particle = readonly [number, number, number, number, number, number, number, number];

function DustLayer({ particles, foreground = false }: { particles: readonly Particle[]; foreground?: boolean }) {
  return (
    <div className={`sanctuary-dust${foreground ? " sanctuary-dust-foreground" : ""}`} aria-hidden="true">
      {particles.map(([left, top, size, duration, delay, depth, dx, dy], index) => (
        <i key={index} style={{
          "--dust-x": `${left}%`,
          "--dust-y": `${top}%`,
          "--dust-size": `${size}px`,
          "--dust-duration": `${duration}s`,
          "--dust-delay": `${delay}s`,
          "--dust-depth": `${depth}px`,
          "--dust-dx": `${dx}px`,
          "--dust-dy": `${dy}px`,
        } as CSSProperties} />
      ))}
    </div>
  );
}

export default function HeroAtmosphere() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = root.current?.closest<HTMLElement>(".hero-premium-opening");
    if (!hero) return;

    const desktop = window.matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let x = 0;
    let y = 0;
    let frame = 0;

    const write = (px = 0, py = 0, scroll = 0) => {
      hero.style.setProperty("--sanctuary-x", `${px * 7}px`);
      hero.style.setProperty("--sanctuary-y", `${py * 5}px`);
      hero.style.setProperty("--sanctuary-tilt-x", `${py * -1.3}deg`);
      hero.style.setProperty("--sanctuary-tilt-y", `${px * 1.8}deg`);
      hero.style.setProperty("--sanctuary-scroll", `${scroll * 16}px`);
    };

    const motionAllowed = () => desktop.matches && !reduced.matches && visible && !document.hidden;
    const render = () => {
      frame = 0;
      if (!motionAllowed()) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      write(x, y, progress);
    };
    const requestFrame = () => {
      if (!frame && motionAllowed()) frame = window.requestAnimationFrame(render);
    };

    const resetPointer = () => { x = 0; y = 0; requestFrame(); };
    const pointer = (event: PointerEvent) => {
      if (!motionAllowed() || event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1));
      y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1));
      requestFrame();
    };

    const sync = () => {
      hero.dataset.sanctuaryVisible = String(visible && !document.hidden);
      if (motionAllowed()) {
        requestFrame();
      } else {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        x = y = 0;
        write();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: "80px" });

    observer.observe(hero);
    hero.addEventListener("pointermove", pointer, { passive: true });
    hero.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", requestFrame, { passive: true });
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener("pointermove", pointer);
      hero.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", requestFrame);
      window.removeEventListener("resize", requestFrame);
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      delete hero.dataset.sanctuaryVisible;
      ["--sanctuary-x", "--sanctuary-y", "--sanctuary-tilt-x", "--sanctuary-tilt-y", "--sanctuary-scroll"].forEach((key) => hero.style.removeProperty(key));
    };
  }, []);

  return (
    <>
      <div className="sanctuary-atmosphere" ref={root} aria-hidden="true">
        <div className="sanctuary-vignette" />
        <div className="sanctuary-rays" />
        <div className="sanctuary-luminous-wash" />
        <SanctuaryParticleField />
        <DustLayer particles={dust} />
      </div>
      <DustLayer particles={foregroundDust} foreground />
    </>
  );
}
