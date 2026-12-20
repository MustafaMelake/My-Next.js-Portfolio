"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./madar.module.css";

const PLANETS = [
  { name: "Earth", g: 9.81 },
  { name: "Moon", g: 1.62 },
  { name: "Mars", g: 3.71 },
  { name: "Jupiter", g: 24.79 },
] as const;

type LabId = "pendulum" | "projectile" | "waves";

const LABS: { id: LabId; name: string; blurb: string }[] = [
  { id: "pendulum", name: "Pendulum", blurb: "Change the length, or take it to another planet. Watch what the period does, and what it doesn't." },
  { id: "projectile", name: "Projectile", blurb: "Pick an angle and a speed, then throw. Your last throws stay on the board to compare." },
  { id: "waves", name: "Interference", blurb: "Two sources, one pool. Where the crests meet you get bright bands; where a crest meets a trough, calm water." },
];

/**
 * Runs `draw(ctx, w, h, t)` on a canvas sized to its box, every frame while
 * it's on screen. Reduced motion draws one frame at t = 0.
 */
function useStage(draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let w = 0;
    let h = 0;
    const start = performance.now();

    const touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let dpr = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const nextDpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
      // Skip resizes that don't change this box (a phone's address bar), which would blank the canvas.
      if (Math.round(r.width) === Math.round(w) && Math.round(r.height) === Math.round(h) && nextDpr === dpr) return;
      dpr = nextDpr;
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) drawRef.current(ctx, w, h, 0);
    };
    const loop = (now: number) => {
      drawRef.current(ctx, w, h, (now - start) / 1000);
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !still) raf = requestAnimationFrame(loop);
    });

    resize();
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (!still) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return ref;
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="grid gap-2.5">
      <span className="flex items-baseline justify-between text-sm font-semibold">
        {label}
        <span className="tabular-nums text-[var(--accent)]">
          {value.toFixed(step < 1 ? 2 : 0)} {unit}
        </span>
      </span>
      <input type="range" className={s.range} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

function Planets({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">Gravity</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {PLANETS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={value === i}
            onClick={() => onChange(i)}
            className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] ${
              value === i ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]" : "border-[var(--rule)] hover:border-[var(--ink)]"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** The live equation under each lab, set like a textbook line. */
function Readout({ children, result }: { children: ReactNode; result: string }) {
  return (
    <div className="rounded-sm bg-[#f6efdf] px-5 py-4 shadow-[0_10px_24px_-14px_rgba(60,40,20,0.5)] ring-1 ring-[var(--rule)]">
      <p className={`${s.formula} text-xl leading-relaxed md:text-2xl`}>{children}</p>
      <p className={`${s.display} mt-1 text-3xl tabular-nums md:text-4xl`}>{result}</p>
    </div>
  );
}

function PendulumLab() {
  const [length, setLength] = useState(1);
  const [planet, setPlanet] = useState(0);
  const g = PLANETS[planet].g;
  const period = 2 * Math.PI * Math.sqrt(length / g);
  const state = useRef({ length, period, phase: 0, last: 0, trail: [] as [number, number][] });
  useEffect(() => {
    state.current.length = length;
    state.current.period = period;
  }, [length, period]);

  const ref = useStage((ctx, w, h, t) => {
    const st = state.current;
    const dt = Math.min(0.05, t - st.last);
    st.last = t;
    // Integrate the phase so changing L or g mid-swing doesn't jump.
    st.phase += (dt / st.period) * Math.PI * 2;
    const theta = 0.42 * Math.cos(st.phase);
    const px = w / 2;
    const py = 28;
    const rod = 40 + (st.length / 2) * (h - 110);
    const bx = px + Math.sin(theta) * rod;
    const by = py + Math.cos(theta) * rod;

    ctx.clearRect(0, 0, w, h);
    // Swing arc and the rest line.
    ctx.strokeStyle = "rgba(43,33,24,0.3)";
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + rod + 30);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px, py, rod, Math.PI / 2 - 0.45, Math.PI / 2 + 0.45);
    ctx.stroke();
    ctx.setLineDash([]);

    st.trail.push([bx, by]);
    if (st.trail.length > 26) st.trail.shift();
    st.trail.forEach(([x, y], i) => {
      ctx.fillStyle = `rgba(122,36,48,${(i / st.trail.length) * 0.22})`;
      ctx.beginPath();
      ctx.arc(x, y, 4 + (i / st.trail.length) * 10, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = "#2b2118";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.fillStyle = "#2b2118";
    ctx.fillRect(px - 30, py - 6, 60, 6);

    const bob = ctx.createRadialGradient(bx - 5, by - 6, 2, bx, by, 18);
    bob.addColorStop(0, "#d86a6f");
    bob.addColorStop(0.5, "#7a2430");
    bob.addColorStop(1, "#3d0f15");
    ctx.fillStyle = bob;
    ctx.beginPath();
    ctx.arc(bx, by, 17, 0, Math.PI * 2);
    ctx.fill();
  });

  return (
    <LabLayout
      stage={<canvas ref={ref} className="h-full w-full" aria-label={`A pendulum ${length.toFixed(2)} metres long swinging on ${PLANETS[planet].name}`} role="img" />}
    >
      <Slider label="Length" value={length} min={0.2} max={2} step={0.01} unit="m" onChange={setLength} />
      <Planets value={planet} onChange={setPlanet} />
      <Readout result={`${period.toFixed(2)} s per swing`}>
        T = 2π √(L / g) = 2π √({length.toFixed(2)} / {g})
      </Readout>
      <p className="text-sm leading-relaxed text-[var(--muted)]">The mass of the bob isn&apos;t in the equation. That&apos;s why a heavier bob swings in exactly the same time.</p>
    </LabLayout>
  );
}

type Throw = { angle: number; speed: number; at: number };

function ProjectileLab() {
  const [angle, setAngle] = useState(42);
  const [speed, setSpeed] = useState(18);
  const g = 9.81;
  const rad = (angle * Math.PI) / 180;
  const range = (speed * speed * Math.sin(2 * rad)) / g;
  const flight = (2 * speed * Math.sin(rad)) / g;
  const throws = useRef<Throw[]>([]);
  const clock = useRef(0);
  const aim = useRef({ angle, speed });
  useEffect(() => {
    aim.current = { angle, speed };
  }, [angle, speed]);

  const launch = () => {
    throws.current = [...throws.current.slice(-3), { angle, speed, at: clock.current }];
  };

  // Throw once when the lab first comes into view, so the board isn't empty.
  useEffect(() => {
    const id = window.setTimeout(launch, 400);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ref = useStage((ctx, w, h, t) => {
    clock.current = t;
    const ground = h - 34;
    const ox = 34;
    // Fixed scale: the longest possible throw (25 m/s at 45°) fills the width.
    const scale = (w - ox - 24) / ((25 * 25) / g);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(43,33,24,0.6)";
    ctx.beginPath();
    ctx.moveTo(0, ground);
    ctx.lineTo(w, ground);
    ctx.stroke();
    ctx.fillStyle = "rgba(43,33,24,0.6)";
    ctx.font = "italic 12px Georgia, serif";
    for (let m = 0; m * scale < w - ox; m += 10) {
      ctx.fillRect(ox + m * scale, ground, 1, 6);
      ctx.fillText(`${m} m`, ox + m * scale - 8, ground + 20);
    }

    // The aim line for the next throw.
    const { angle: a, speed: v } = aim.current;
    const ar = (a * Math.PI) / 180;
    ctx.strokeStyle = "rgba(122,36,48,0.55)";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(ox, ground);
    ctx.lineTo(ox + Math.cos(ar) * v * 3.2, ground - Math.sin(ar) * v * 3.2);
    ctx.stroke();
    ctx.setLineDash([]);

    throws.current.forEach((th, i) => {
      const r = (th.angle * Math.PI) / 180;
      const T = (2 * th.speed * Math.sin(r)) / g;
      // Play the flight at real time, so a high lob really does take longer.
      const elapsed = Math.min(T, t - th.at);
      const last = i === throws.current.length - 1;
      ctx.strokeStyle = last ? "#7a2430" : `rgba(43,33,24,${0.2 + i * 0.1})`;
      ctx.lineWidth = last ? 2.5 : 1.5;
      ctx.beginPath();
      for (let k = 0; k <= 60; k++) {
        const tt = (elapsed * k) / 60;
        const x = ox + th.speed * Math.cos(r) * tt * scale;
        const y = ground - (th.speed * Math.sin(r) * tt - 0.5 * g * tt * tt) * scale;
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.lineWidth = 1;
      const x = ox + th.speed * Math.cos(r) * elapsed * scale;
      const y = ground - (th.speed * Math.sin(r) * elapsed - 0.5 * g * elapsed * elapsed) * scale;
      ctx.fillStyle = last ? "#7a2430" : "rgba(43,33,24,0.45)";
      ctx.beginPath();
      ctx.arc(x, y, last ? 8 : 5, 0, Math.PI * 2);
      ctx.fill();
      if (elapsed >= T && last) {
        ctx.fillStyle = "#a8834a";
        ctx.fillRect(x - 1, ground - 14, 2, 14);
      }
    });
  });

  return (
    <LabLayout stage={<canvas ref={ref} className="h-full w-full" role="img" aria-label={`Projectile thrown at ${angle} degrees and ${speed} metres per second`} />}>
      <Slider label="Launch angle" value={angle} min={10} max={80} step={1} unit="°" onChange={setAngle} />
      <Slider label="Speed" value={speed} min={5} max={25} step={1} unit="m/s" onChange={setSpeed} />
      <button
        type="button"
        onClick={launch}
        className="justify-self-start rounded-sm bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--paper)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
      >
        Throw
      </button>
      <Readout result={`${range.toFixed(1)} m, in the air ${flight.toFixed(2)} s`}>
        R = v² sin 2θ / g = {speed}² × sin {2 * angle}° / {g}
      </Readout>
      <p className="text-sm leading-relaxed text-[var(--muted)]">Try 30° and then 60°. Same speed, same landing spot. The sine of 60° and 120° is the same number.</p>
    </LabLayout>
  );
}

const INK = [43, 33, 24];
const MID = [140, 104, 66];
const PAPER = [244, 228, 190];
const mix = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function WavesLab() {
  const [lambda, setLambda] = useState(0.6);
  const [gap, setGap] = useState(2.4);
  const params = useRef({ lambda, gap });
  useEffect(() => {
    params.current = { lambda, gap };
  }, [lambda, gap]);
  const buf = useRef<{ img: ImageData; off: HTMLCanvasElement } | null>(null);

  const ref = useStage((ctx, w, h, t) => {
    const cols = 180;
    const rows = Math.max(60, Math.round((cols * h) / Math.max(w, 1)));
    if (!buf.current || buf.current.img.width !== cols || buf.current.img.height !== rows) {
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      buf.current = { img: new ImageData(cols, rows), off };
    }
    const { img, off } = buf.current;
    const { lambda: L, gap: d } = params.current;
    // The pool is 10 units wide; sources sit near the left edge.
    const unit = cols / 10;
    const s1y = rows / 2 - (d / 2) * unit;
    const s2y = rows / 2 + (d / 2) * unit;
    const sx = 0.6 * unit;
    const k = (2 * Math.PI) / (L * unit);
    const wt = t * 5;
    const data = img.data;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const r1 = Math.hypot(x - sx, y - s1y);
        const r2 = Math.hypot(x - sx, y - s2y);
        const a = (Math.sin(k * r1 - wt) + Math.sin(k * r2 - wt)) / 2;
        const v = (a + 1) / 2;
        const i = (y * cols + x) * 4;
        // Sepia ink in the troughs, through umber, to bright paper on the crests.
        const c = v < 0.5 ? mix(INK, MID, v * 2) : mix(MID, PAPER, (v - 0.5) * 2);
        data[i] = c[0];
        data[i + 1] = c[1];
        data[i + 2] = c[2];
        data[i + 3] = 255;
      }
    }
    off.getContext("2d")!.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, w, h);
    ctx.fillStyle = "#7a2430";
    for (const y of [s1y, s2y]) {
      ctx.beginPath();
      ctx.arc((sx / cols) * w, (y / rows) * h, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const ratio = lambda / gap;
  const first = ratio < 1 ? `${((Math.asin(ratio) * 180) / Math.PI).toFixed(1)}°` : "no bright band beyond the centre";

  return (
    <LabLayout stage={<canvas ref={ref} className="h-full w-full" role="img" aria-label="Two wave sources interfering, making bright and dark bands" />}>
      <Slider label="Wavelength" value={lambda} min={0.3} max={1.4} step={0.01} unit="m" onChange={setLambda} />
      <Slider label="Gap between sources" value={gap} min={0.8} max={4} step={0.01} unit="m" onChange={setGap} />
      <Readout result={`First bright band at ${first}`}>
        d sin θ = nλ, so sin θ₁ = {lambda.toFixed(2)} / {gap.toFixed(2)}
      </Readout>
      <p className="text-sm leading-relaxed text-[var(--muted)]">Shorter waves or a wider gap squeeze the bands together. It&apos;s the same maths as Young&apos;s double slit with light.</p>
    </LabLayout>
  );
}

function LabLayout({ stage, children }: { stage: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
      <div className={`${s.graph} relative aspect-[4/3] overflow-hidden rounded-sm ring-1 ring-[var(--rule)] sm:aspect-[16/10]`}>{stage}</div>
      <div className="grid content-start gap-6">{children}</div>
    </div>
  );
}

/** Three small simulations a visitor can play with, switched by tabs. */
export function Labs() {
  const [lab, setLab] = useState<LabId>("pendulum");
  const current = LABS.find((l) => l.id === lab)!;

  return (
    <div>
      <div role="tablist" aria-label="Choose a lab" className="flex flex-wrap gap-x-8 gap-y-2">
        {LABS.map((l) => (
          <button
            key={l.id}
            role="tab"
            id={`tab-${l.id}`}
            aria-selected={lab === l.id}
            aria-controls="lab-panel"
            type="button"
            onClick={() => setLab(l.id)}
            className={`${s.display} border-b-2 px-1 pb-1 text-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:text-3xl ${
              lab === l.id ? "border-[var(--accent)] text-[var(--accent)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">{current.blurb}</p>
      <div id="lab-panel" role="tabpanel" aria-labelledby={`tab-${lab}`} className="mt-8">
        {lab === "pendulum" && <PendulumLab />}
        {lab === "projectile" && <ProjectileLab />}
        {lab === "waves" && <WavesLab />}
      </div>
    </div>
  );
}
