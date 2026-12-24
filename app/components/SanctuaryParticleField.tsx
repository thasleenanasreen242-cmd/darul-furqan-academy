"use client";

import { useEffect, useRef } from "react";

type Mote = {
  x: number; y: number; vx: number; vy: number;
  baseX: number; baseY: number; depth: number; radius: number; phase: number; pulse: number;
};

const TAU = Math.PI * 2;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** A small transparent 2D lighting layer inspired by SensCore's reactive HUD.
 * Independent depth, drift and local pointer forces give the motes a 3D feel
 * without WebGL, a new dependency, or a constantly moving DOM layout. */
export default function SanctuaryParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>(".hero-premium-opening");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 800px), (pointer: coarse)");
    let width = 0, height = 0, frame = 0, last = 0, time = 0;
    let visible = true, active = false, touchId = -1, touchUntil = 0;
    let pointerX = 0, pointerY = 0, glowX = 0, glowY = 0, glowOpacity = 0;
    let motes: Mote[] = [];

    // Rasterize a luminous core and its falloff once, not once per mote per frame.
    function makeSprite(cream: boolean) {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      const paint = sprite.getContext("2d")!;
      const glow = paint.createRadialGradient(32, 32, 0, 32, 32, 32);
      glow.addColorStop(0, cream ? "rgba(255,248,216,1)" : "rgba(255,230,171,1)");
      glow.addColorStop(.095, cream ? "rgba(255,240,196,.97)" : "rgba(238,193,108,.92)");
      glow.addColorStop(.20, "rgba(229,180,92,.53)");
      glow.addColorStop(.45, "rgba(222,170,77,.15)");
      glow.addColorStop(1, "rgba(192,152,76,0)");
      paint.fillStyle = glow;
      paint.fillRect(0, 0, 64, 64);
      return sprite;
    }
    const amber = makeSprite(false), ivory = makeSprite(true);

    function createMotes(count: number) {
      // Deterministic positions for a calm distribution, including the copy side.
      let seed = 24127;
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      return Array.from({ length: count }, (_, i) => {
        const depth = .28 + random() * .72;
        const baseX = (random() - .5) * (.22 + depth * .23);
        const baseY = -(.10 + random() * .30) * (.65 + depth * .65);
        const x = (i % 3 === 0 ? random() * .52 : .26 + random() * .74) * width;
        return {
          x, y: (.035 + random() * .93) * height,
          vx: baseX, vy: baseY, baseX, baseY, depth,
          radius: (9 + random() * 9) * (.65 + depth * .55),
          phase: random() * TAU, pulse: .65 + random() * .7,
        };
      });
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const dpr = Math.min(window.devicePixelRatio || 1, compact.matches ? 1.25 : 1.6);
      if (Math.abs(width - rect.width) < .5 && Math.abs(height - rect.height) < .5 &&
          canvas!.width === Math.round(rect.width * dpr) && canvas!.height === Math.round(rect.height * dpr) &&
          motes.length === (reduced.matches ? 12 : compact.matches ? 17 : 38)) return;
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = createMotes(reduced.matches ? 12 : compact.matches ? 17 : 38);
      canvas!.dataset.particleCount = String(motes.length);
      glowX = pointerX = width * .7;
      glowY = pointerY = height * .36;
      glowOpacity = 0;
      draw(false, 1);
    }

    function readPointer(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointerX = clamp(event.clientX - rect.left, 0, width);
      pointerY = clamp(event.clientY - rect.top, 0, height);
      if (!active && glowOpacity < .04) {
        glowX = pointerX;
        glowY = pointerY;
      }
      active = true;
    }
    function pointerMove(event: PointerEvent) {
      if (reduced.matches || !visible || (event.pointerType === "touch" && event.pointerId !== touchId)) return;
      readPointer(event);
    }
    function pointerDown(event: PointerEvent) {
      if (reduced.matches || !visible) return;
      if (event.pointerType === "touch") {
        touchId = event.pointerId;
        touchUntil = performance.now() + 420;
      }
      readPointer(event);
    }
    function release(event: PointerEvent) {
      if (event.pointerType === "touch" && event.pointerId === touchId) {
        touchId = -1;
        active = false;
        if (event.type === "pointercancel") touchUntil = 0;
      }
    }
    function leave(event?: PointerEvent) {
      active = false;
      touchId = -1;
      if (!event || event.pointerType !== "touch") touchUntil = 0;
    }

    function draw(animate: boolean, step: number) {
      if (!width || !height) return;
      ctx!.clearRect(0, 0, width, height);
      const mobile = compact.matches;
      const reach = mobile ? 115 : 190;
      if (animate) {
        glowX += (pointerX - glowX) * Math.min(1, .12 * step);
        glowY += (pointerY - glowY) * Math.min(1, .12 * step);
        glowOpacity += (((active || performance.now() < touchUntil) ? 1 : 0) - glowOpacity) * Math.min(1, .075 * step);
      }

      // A smooth following pool of warm light, with no hard cursor rings.
      if (animate && glowOpacity > .01) {
        const glow = ctx!.createRadialGradient(glowX, glowY, 0, glowX, glowY, reach * 1.7);
        glow.addColorStop(0, `rgba(245,211,139,${.14 * glowOpacity})`);
        glow.addColorStop(.32, `rgba(213,167,88,${.075 * glowOpacity})`);
        glow.addColorStop(.7, `rgba(161,139,75,${.025 * glowOpacity})`);
        glow.addColorStop(1, "rgba(161,139,75,0)");
        ctx!.fillStyle = glow;
        ctx!.fillRect(Math.max(0, glowX - reach * 1.7), Math.max(0, glowY - reach * 1.7), reach * 3.4, reach * 3.4);
      }

      for (const [index, mote] of motes.entries()) {
        let proximity = 0;
        if (animate) {
          const dx = mote.x - glowX, dy = mote.y - glowY;
          const distance = Math.hypot(dx, dy);
          if (distance > .01 && distance < reach && glowOpacity > .02) {
            proximity = 1 - distance / reach;
            const force = proximity * proximity * (.48 + mote.depth * .68) * glowOpacity * step;
            mote.vx += dx / distance * force;
            mote.vy += dy / distance * force;
          }
          const damping = 1 - Math.pow(.961, step);
          mote.vx += (mote.baseX - mote.vx) * damping;
          mote.vy += (mote.baseY - mote.vy) * damping;
          const speed = Math.hypot(mote.vx, mote.vy);
          if (speed > 2.1) { mote.vx *= 2.1 / speed; mote.vy *= 2.1 / speed; }
          mote.x += (mote.vx + Math.sin(time * .47 + mote.phase) * .12 * mote.depth) * step;
          mote.y += mote.vy * step;
          if (mote.x < -24) mote.x = width + 24;
          if (mote.x > width + 24) mote.x = -24;
          if (mote.y < -24) mote.y = height + 24;
          if (mote.y > height + 24) mote.y = -24;
        }
        const pulse = .65 + .35 * Math.sin(time * mote.pulse + mote.phase);
        const size = mote.radius * (1 + pulse * .22 + proximity * .16 * glowOpacity);
        const copyDim = mote.x < width * .43 && !mobile ? .66 : 1;
        ctx!.globalAlpha = clamp((.23 + pulse * .44 + proximity * .24 * glowOpacity) * copyDim, .12, .9);
        ctx!.drawImage(index % 4 === 0 ? ivory : amber, mote.x - size, mote.y - size, size * 2, size * 2);
      }
      ctx!.globalAlpha = 1;
    }

    function canAnimate() { return visible && !document.hidden && !reduced.matches && width > 0 && height > 0; }
    function render(now: number) {
      frame = 0;
      if (!canAnimate()) return;
      const elapsed = last ? now - last : 16.67;
      if (!last || !compact.matches || elapsed >= 30) {
        const step = clamp(elapsed / 16.67, .4, 2.8);
        last = now;
        time += step / 60;
        draw(true, step);
      }
      frame = window.requestAnimationFrame(render);
    }
    function sync() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      const animate = canAnimate();
      canvas!.dataset.motion = animate ? "running" : "paused";
      if (animate) frame = window.requestAnimationFrame(render);
      else {
        leave();
        glowOpacity = 0;
        draw(false, 1);
      }
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const observer = new ResizeObserver(() => { resize(); sync(); });
    visibility.observe(hero);
    observer.observe(hero);
    const mediaChange = () => { resize(); sync(); };

    hero.addEventListener("pointermove", pointerMove, { passive: true });
    hero.addEventListener("pointerdown", pointerDown, { passive: true });
    hero.addEventListener("pointerleave", leave, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", release, { passive: true });
    document.addEventListener("visibilitychange", sync);
    compact.addEventListener("change", mediaChange);
    reduced.addEventListener("change", mediaChange);
    resize();
    sync();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      hero.removeEventListener("pointermove", pointerMove);
      hero.removeEventListener("pointerdown", pointerDown);
      hero.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      document.removeEventListener("visibilitychange", sync);
      compact.removeEventListener("change", mediaChange);
      reduced.removeEventListener("change", mediaChange);
    };
  }, []);

  return <canvas ref={ref} className="sanctuary-particle-field" aria-hidden="true" />;
}
