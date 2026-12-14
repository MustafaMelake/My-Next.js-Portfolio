"use client";

import { useEffect, useRef } from "react";

/**
 * "Madar" means orbit: three electron paths round a nucleus, each with one
 * body travelling along it. The single moving thing on the page; it stops
 * for visitors who ask for reduced motion.
 */
const ORBITS = [
  { tilt: 0, dur: 7, start: 0 },
  { tilt: 60, dur: 9, start: 0.35 },
  { tilt: -60, dur: 11, start: 0.7 },
];
const RX = 190;
const RY = 70;
// Ellipse centred on 0,0 as a path, so animateMotion can follow it.
const PATH = `M ${RX} 0 A ${RX} ${RY} 0 1 1 ${-RX} 0 A ${RX} ${RY} 0 1 1 ${RX} 0 Z`;

export function Orbit() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => (mq.matches ? ref.current?.pauseAnimations() : ref.current?.unpauseAnimations());
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]" aria-hidden>
      <svg ref={ref} viewBox="-220 -220 440 440" className="h-full w-full">
        {ORBITS.map((o) => (
          <g key={o.tilt} transform={`rotate(${o.tilt})`}>
            <path d={PATH} fill="none" stroke="#E4E4EA" strokeWidth="2" />
            <circle r="11" fill="var(--accent)">
              <animateMotion dur={`${o.dur}s`} repeatCount="indefinite" path={PATH} begin={`-${o.start * o.dur}s`} />
            </circle>
          </g>
        ))}
        <circle r="46" fill="#0B0B0F" />
        <circle r="46" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 7" transform="scale(1.35)" />
      </svg>
    </div>
  );
}
