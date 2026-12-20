"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's background: a sheet of spacetime drawn as a grid, bent by a mass
 * that follows the pointer (or drifts on its own), with a moon in orbit
 * round it. Reduced motion draws one still frame.
 */
export function SpacetimeGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const mass = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let lastPointer = -1e9;
    let t0 = performance.now();

    // Phones get a lighter canvas: fewer pixels and 30 frames a second.
    const touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const frameGap = touch ? 1000 / 30 : 0;
    let lastFrame = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const nextDpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
      // A phone's address bar showing or hiding fires resize without changing
      // this box; resetting the canvas then would blank it for a frame.
      if (Math.round(r.width) === Math.round(w) && Math.round(r.height) === Math.round(h) && nextDpr === dpr) return;
      dpr = nextDpr;
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!mass.x) {
        mass.x = target.x = w * 0.7;
        mass.y = target.y = h * (w < 768 ? 0.9 : 0.55);
      }
    };

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      lastPointer = performance.now();
    };

    // How far a grid point is pulled toward the mass.
    const bend = (px: number, py: number) => {
      const dx = mass.x - px;
      const dy = mass.y - py;
      const d2 = dx * dx + dy * dy;
      const pull = 5200 / (d2 + 5200);
      return [px + dx * pull * 0.55, py + dy * pull * 0.55, pull] as const;
    };

    const draw = (now: number) => {
      if (frameGap && now - lastFrame < frameGap) {
        if (!still && visible) raf = requestAnimationFrame(draw);
        return;
      }
      lastFrame = now;
      const t = (now - t0) / 1000;
      // With no pointer for a while, the mass drifts on a slow figure eight.
      if (now - lastPointer > 2500) {
        // On narrow screens it stays below the text, at the buttons' level.
        const narrow = w < 768;
        target.x = w * (narrow ? 0.5 + 0.3 * Math.sin(t * 0.23) : 0.66 + 0.16 * Math.sin(t * 0.23));
        target.y = h * (narrow ? 0.9 + 0.04 * Math.sin(t * 0.46) : 0.52 + 0.14 * Math.sin(t * 0.46));
      }
      mass.x += (target.x - mass.x) * 0.06;
      mass.y += (target.y - mass.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      // The well itself: a soft glow where space is most curved.
      const glow = ctx.createRadialGradient(mass.x, mass.y, 0, mass.x, mass.y, 220);
      glow.addColorStop(0, "rgba(201,163,94,0.30)");
      glow.addColorStop(1, "rgba(201,163,94,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const step = w < 640 ? 34 : 44;
      const seg = 12;
      ctx.lineWidth = 1;
      for (let pass = 0; pass < 2; pass++) {
        const lines = pass === 0 ? Math.ceil(h / step) + 1 : Math.ceil(w / step) + 1;
        for (let i = 0; i <= lines; i++) {
          ctx.beginPath();
          const len = pass === 0 ? w : h;
          let maxPull = 0;
          for (let s = 0; s <= len + seg; s += seg) {
            const px = pass === 0 ? s : i * step;
            const py = pass === 0 ? i * step : s;
            const [x, y, p] = bend(px, py);
            if (p > maxPull) maxPull = p;
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(43,33,24,${0.07 + maxPull * 0.3})`;
          ctx.stroke();
        }
      }

      // The mass, and a moon on an elliptical orbit round it.
      const a = t * 1.1;
      const mx = mass.x + Math.cos(a) * 92;
      const my = mass.y + Math.sin(a) * 34;
      ctx.strokeStyle = "rgba(43,33,24,0.35)";
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.ellipse(mass.x, mass.y, 92, 34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const behind = Math.sin(a) < 0;
      const moon = () => {
        ctx.fillStyle = "#2b2118";
        ctx.beginPath();
        ctx.arc(mx, my, 6, 0, Math.PI * 2);
        ctx.fill();
      };
      if (behind) moon();
      const body = ctx.createRadialGradient(mass.x - 8, mass.y - 10, 2, mass.x, mass.y, 26);
      body.addColorStop(0, "#f3dfa8");
      body.addColorStop(0.45, "#c9a35e");
      body.addColorStop(1, "#7a5524");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(mass.x, mass.y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#2b2118";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.lineWidth = 1;
      if (!behind) moon();

      if (!still && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !still) raf = requestAnimationFrame(draw);
    });

    resize();
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    t0 = performance.now();
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
