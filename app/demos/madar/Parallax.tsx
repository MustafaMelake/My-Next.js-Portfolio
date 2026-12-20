"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Layer = { el: HTMLElement; speed: number; mouse: number; rotate: number };

const layers = new Set<Layer>();
let raf = 0;
let pointerX = 0;
let pointerY = 0;
let listening = false;

function frame() {
  raf = 0;
  const vh = window.innerHeight;
  layers.forEach(({ el, speed, mouse, rotate }) => {
    const parent = el.parentElement ?? el;
    const r = parent.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) return;
    // Distance of the layer's section from the middle of the screen.
    const d = r.top + r.height / 2 - vh / 2;
    const y = -d * speed + pointerY * mouse;
    const x = pointerX * mouse;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(d * rotate).toFixed(2)}deg)`;
  });
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(frame);
}

function onPointer(e: PointerEvent) {
  pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
  schedule();
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pointermove", onPointer, { passive: true });
}

function stop() {
  if (layers.size) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  window.removeEventListener("pointermove", onPointer);
}

/**
 * Moves its children against the scroll (speed > 0 drifts up faster than the
 * page, < 0 lags behind) and, with `mouse`, a few pixels toward the pointer.
 * One shared scroll listener drives every layer; reduced motion turns it off.
 */
export function Parallax({
  speed = 0.15,
  mouse = 0,
  rotate = 0,
  desktopOnly = false,
  className,
  style,
  children,
}: {
  speed?: number;
  mouse?: number;
  rotate?: number;
  /** Also stay still on narrow windows, where layers moving past each other can cover text. */
  desktopOnly?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Touch screens scroll on their own thread; moving layers from a scroll
    // listener there makes the page judder and leaves blank strips, so
    // parallax only runs with a mouse.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (desktopOnly && !window.matchMedia("(min-width: 768px)").matches) return;
    const layer = { el, speed, mouse, rotate };
    layers.add(layer);
    start();
    schedule();
    return () => {
      layers.delete(layer);
      stop();
    };
  }, [speed, mouse, rotate, desktopOnly]);

  return (
    <div ref={ref} aria-hidden className={className} style={{ willChange: "transform", ...style }}>
      {children}
    </div>
  );
}
