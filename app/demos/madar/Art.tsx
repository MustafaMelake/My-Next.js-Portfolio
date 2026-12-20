import s from "./madar.module.css";

/**
 * The page's illustrations, drawn as SVG in the folio palette (cream lines and
 * antique gold on leather, sepia ink on paper), so they need no image files.
 */

const CREAM = "#f1e6cc";
const GOLD = "#c9a35e";
const OXBLOOD = "#9a2b2b";
const INK = "#2b2118";

/** A portrait tipped into the page like an old photograph, with tape and a written caption. */
export function Photo({
  src,
  name,
  caption,
  tilt = 0,
  tape = true,
  className,
  priority = false,
}: {
  src: string;
  name: string;
  caption?: string;
  tilt?: number;
  tape?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`${s.photo} relative ${className ?? ""}`} style={{ transform: `rotate(${tilt}deg)` }}>
      {tape && <span className={`${s.tape} -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]`} aria-hidden />}
      {/* eslint-disable-next-line @next/next/no-img-element -- small static portraits, already sized */}
      <img src={src} alt={`Portrait of ${name}`} width={640} height={800} loading={priority ? "eager" : "lazy"} decoding="async" />
      {caption && <figcaption className={`${s.script} absolute inset-x-0 bottom-1.5 text-center text-[15px] text-[var(--ink)]/80`}>{caption}</figcaption>}
    </figure>
  );
}

/** An orrery drawn in ink: the sun, three orbits and their planets, turning slowly. */
export function Orrery({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <g fill="none" stroke={INK} strokeOpacity="0.55">
        <circle cx="200" cy="200" r="190" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="104" strokeDasharray="1 4" />
        <circle cx="200" cy="200" r="62" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <line key={i} x1={200 + Math.cos(a) * 182} y1={200 + Math.sin(a) * 182} x2={200 + Math.cos(a) * 190} y2={200 + Math.sin(a) * 190} />;
        })}
      </g>
      <g className={s.spinSlow} style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}>
        <line x1="200" y1="200" x2="350" y2="200" stroke={INK} strokeOpacity="0.4" />
        <circle cx="350" cy="200" r="11" fill={OXBLOOD} />
      </g>
      <g className={s.spin} style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}>
        <line x1="200" y1="200" x2="200" y2="96" stroke={INK} strokeOpacity="0.4" />
        <circle cx="200" cy="96" r="8" fill={INK} />
        <circle cx="200" cy="96" r="16" fill="none" stroke={INK} strokeOpacity="0.5" />
      </g>
      <g className={s.spinReverse} style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}>
        <circle cx="138" cy="200" r="6" fill={GOLD} stroke={INK} />
      </g>
      <circle cx="200" cy="200" r="26" fill={GOLD} stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={200 + Math.cos(a) * 30} y1={200 + Math.sin(a) * 30} x2={200 + Math.cos(a) * 40} y2={200 + Math.sin(a) * 40} stroke={INK} strokeWidth="1.5" />;
      })}
    </svg>
  );
}

/** White light into a prism, a spectrum out the other side. */
export function Prism({ className }: { className?: string }) {
  const bands = ["#b5413a", "#c9703a", "#c9a35e", "#d6c56a", "#6f9a6a", "#4f7398", "#6a5490"];
  return (
    <svg viewBox="0 0 520 320" className={className} aria-hidden>
      <defs>
        <linearGradient id="spectrum-fade" x1="286" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="spectrum-mask">
          <rect x="0" y="0" width="520" height="320" fill="url(#spectrum-fade)" />
        </mask>
      </defs>
      <path d="M0 196 L214 168" stroke={CREAM} strokeWidth="4" strokeLinecap="round" className={s.beam} />
      <g mask="url(#spectrum-mask)">
        {bands.map((c, i) => (
          <path key={c} d={`M286 168 L520 ${96 + i * 26}`} stroke={c} strokeWidth="8" strokeOpacity="0.85" className={s.beam} style={{ animationDelay: `${0.9 + i * 0.08}s` }} />
        ))}
      </g>
      <path d="M250 40 L340 236 L160 236 Z" fill="rgba(241,230,204,0.08)" stroke={GOLD} strokeWidth="2" strokeLinejoin="round" />
      <path d="M250 40 L282 110" stroke={CREAM} strokeOpacity="0.5" strokeWidth="1.5" />
    </svg>
  );
}

/** Course art: a pendulum caught mid-swing, with its earlier positions. */
export function PendulumArt() {
  return (
    <svg viewBox="0 0 240 180" width="240" height="180" className="block h-auto w-full" aria-hidden>
      <rect x="90" y="18" width="60" height="4" fill={CREAM} />
      {[-34, -20, -6, 8].map((a, i) => (
        <g key={a} transform={`rotate(${a} 120 22)`} opacity={0.15 + i * 0.12}>
          <line x1="120" y1="22" x2="120" y2="132" stroke={CREAM} strokeWidth="1" />
          <circle cx="120" cy="140" r="10" fill="none" stroke={CREAM} />
        </g>
      ))}
      <g transform="rotate(22 120 22)">
        <line x1="120" y1="22" x2="120" y2="132" stroke={CREAM} strokeWidth="1.5" />
        <circle cx="120" cy="140" r="12" fill={GOLD} />
      </g>
      <path d="M58 150 A 118 118 0 0 0 182 150" fill="none" stroke={GOLD} strokeOpacity="0.6" strokeDasharray="3 5" />
    </svg>
  );
}

/** Course art: a bar magnet and its field lines. */
export function MagnetArt() {
  const loops = [22, 40, 60, 82];
  return (
    <svg viewBox="0 0 240 180" width="240" height="180" className="block h-auto w-full" aria-hidden>
      {loops.map((r, i) => (
        <g key={r} fill="none" stroke={CREAM} strokeOpacity={0.6 - i * 0.1} strokeWidth="1">
          <path d={`M88 90 C 88 ${90 - r * 1.3}, 152 ${90 - r * 1.3}, 152 90`} />
          <path d={`M88 90 C 88 ${90 + r * 1.3}, 152 ${90 + r * 1.3}, 152 90`} />
        </g>
      ))}
      <line x1="10" y1="90" x2="88" y2="90" stroke={CREAM} strokeOpacity="0.6" />
      <line x1="152" y1="90" x2="230" y2="90" stroke={CREAM} strokeOpacity="0.6" />
      <rect x="78" y="76" width="42" height="28" fill={OXBLOOD} />
      <rect x="120" y="76" width="42" height="28" fill={GOLD} />
      <text x="99" y="95" textAnchor="middle" fontSize="15" fontFamily="serif" fill={CREAM}>N</text>
      <text x="141" y="95" textAnchor="middle" fontSize="15" fontFamily="serif" fill="#241912">S</text>
    </svg>
  );
}

/** Course art: an atom, with electrons travelling their orbits. */
export function OrbitArt({ ink = false }: { ink?: boolean }) {
  const line = ink ? INK : CREAM;
  return (
    <svg viewBox="0 0 240 180" width="240" height="180" className="block h-auto w-full" aria-hidden>
      {[0, 60, -60].map((tilt, i) => (
        <g key={tilt} transform={`rotate(${tilt} 120 90)`}>
          <ellipse cx="120" cy="90" rx="92" ry="30" fill="none" stroke={line} strokeOpacity="0.5" />
          <g className={i === 1 ? s.spinReverse : s.spin} style={{ transformOrigin: "120px 90px", transformBox: "view-box" }}>
            <circle cx="212" cy="90" r="5" fill={GOLD} />
          </g>
        </g>
      ))}
      <circle cx="120" cy="90" r="14" fill={OXBLOOD} />
      <circle cx="115" cy="85" r="4" fill={CREAM} fillOpacity="0.4" />
    </svg>
  );
}

/** A wax seal in oxblood, pressed with the Madar mark. */
export function WaxSeal({ className }: { className?: string }) {
  const blob = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = 46 + (i % 2 ? 3.5 : -2) + Math.sin(i * 1.7) * 2;
    return `${50 + Math.cos(a) * r * 0.98},${50 + Math.sin(a) * r}`;
  }).join(" ");
  return (
    <svg viewBox="-4 -4 108 108" className={className} aria-hidden>
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#b43a3f" />
          <stop offset="0.6" stopColor="#7a2430" />
          <stop offset="1" stopColor="#4d1219" />
        </radialGradient>
      </defs>
      <polygon points={blob} fill="url(#wax)" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#4d1219" strokeWidth="2" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#c4575b" strokeOpacity="0.5" />
      <ellipse cx="50" cy="50" rx="22" ry="9" fill="none" stroke="#f1d5c4" strokeOpacity="0.7" strokeWidth="1.5" transform="rotate(-25 50 50)" />
      <circle cx="50" cy="50" r="6" fill="#f1d5c4" fillOpacity="0.75" />
      <circle cx="69" cy="41" r="2.5" fill="#f1d5c4" fillOpacity="0.75" />
    </svg>
  );
}

/** A running sine wave, used as the break between two sections. */
export function WaveRule({ className }: { className?: string }) {
  return <div aria-hidden className={`${s.waveRule} ${className ?? ""}`} />;
}
