import type { Metadata } from "next";
import Link from "next/link";
import { EB_Garamond, IM_Fell_English, La_Belle_Aurore, STIX_Two_Text } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { MagnetArt, OrbitArt, Orrery, PendulumArt, Photo, Prism, WaveRule, WaxSeal } from "./Art";
import { BETWEEN, COURSES, FAQ, REPORT, RESULTS, SCIENTISTS, TUTOR, VOICES, portrait } from "./data";
import { DEMO_LOGIN, FILES, KPIS, VIDEOS, num } from "./dashboard-data";
import { Labs } from "./Labs";
import { MobileNav } from "./MobileNav";
import { Parallax } from "./Parallax";
import { SpacetimeGrid } from "./SpacetimeGrid";
import { RevenueBars, VideoThumb } from "./TeacherDashboard";
import { Timetable } from "./Timetable";
import s from "./madar.module.css";

// Letterpress for display, Garamond for reading, a pen for margin notes, STIX for equations.
const display = IM_Fell_English({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });
const body = EB_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"] });
const script = La_Belle_Aurore({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const math = STIX_Two_Text({ subsets: ["latin", "greek"], style: ["italic"], weight: ["400"], variable: "--font-math" });

export const metadata: Metadata = {
  title: "Madar Physics, tutoring with Dr. Clara Lindqvist (demo)",
  description: "Demo site for a physics tutor in Copenhagen and Malmö: live experiments, the scientists behind each topic, group timetable with free seats and a tutor dashboard.",
};

const ART = { pendulum: PendulumArt, magnet: MagnetArt, orbit: OrbitArt };

const HERO_PHOTOS = [
  { id: "newton", name: "Isaac Newton", caption: "Newton, 1689", tilt: -7, x: "2%", y: "4%", w: "w-[44%]", speed: 0.1, mouse: 10 },
  { id: "curie", name: "Marie Curie", caption: "Curie, c. 1920", tilt: 5, x: "52%", y: "0%", w: "w-[40%]", speed: 0.22, mouse: 16 },
  { id: "einstein", name: "Albert Einstein", caption: "Einstein, 1947", tilt: -3, x: "14%", y: "48%", w: "w-[42%]", speed: 0.32, mouse: 22 },
  { id: "bohr", name: "Niels Bohr", caption: "Bohr, Copenhagen", tilt: 8, x: "58%", y: "46%", w: "w-[38%]", speed: 0.16, mouse: 12 },
];

const NAV = [
  ["#minds", "The scientists"],
  ["#labs", "Laboratory"],
  ["#courses", "Courses"],
  ["#timetable", "Timetable"],
  ["#results", "Results"],
  ["#faq", "Questions"],
] as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
        <ellipse cx="20" cy="20" rx="17" ry="7" fill="none" stroke={light ? "#f1e6cc" : "#2b2118"} strokeWidth="1.5" transform="rotate(-25 20 20)" />
        <circle cx="20" cy="20" r="6" fill="#c9a35e" stroke={light ? "#f1e6cc" : "#2b2118"} />
        <circle cx="35" cy="13" r="2.4" fill="#9a2b2b" />
      </svg>
      <span className={`${s.display} text-[1.7rem] leading-none`}>Madar</span>
    </span>
  );
}

function SectionTitle({ children, note, light = false }: { children: React.ReactNode; note?: string; light?: boolean }) {
  return (
    <div>
      <h2 className={`${s.display} text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02]`}>{children}</h2>
      {note && <p className={`mt-4 max-w-xl text-xl leading-relaxed ${light ? "text-[#f1e6cc]/75" : "text-[var(--muted)]"}`}>{note}</p>}
    </div>
  );
}

const primary =
  "inline-block rounded-sm bg-[var(--accent)] px-8 py-4 text-lg font-semibold text-[var(--paper)] shadow-[0_10px_24px_-12px_rgba(122,36,48,0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]";

export default function MadarPage() {
  return (
    <div lang="en" dir="ltr" className={`${body.className} ${display.variable} ${script.variable} ${math.variable} ${s.root} min-h-dvh`}>
      <DemoBar name="Madar Physics" lang="en" />

      {/* Solid on phones: a blurred, see-through sticky bar repaints on every scroll frame there. */}
      <header className="sticky top-0 z-40 border-b-[3px] border-double border-[var(--gold-deep)]/60 bg-[var(--paper)] lg:bg-[var(--paper)]/92 lg:backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3 sm:px-8 lg:px-5">
          <a href="#top" aria-label="Madar Physics, back to top">
            <Logo />
          </a>
          <nav className="hidden gap-7 text-[17px] text-[var(--ink)]/80 lg:flex" aria-label="Sections">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="underline-offset-[6px] hover:text-[var(--accent)] hover:underline focus-visible:text-[var(--accent)]">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#timetable"
              className="whitespace-nowrap rounded-sm bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--paper)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] sm:px-5"
            >
              <span className="sm:hidden">Free session</span>
              <span className="hidden sm:inline">Book a free session</span>
            </a>
            <MobileNav links={NAV} />
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero: a manuscript page with spacetime drawn on it in ink, and the people who worked it out. */}
        <section className="relative isolate overflow-hidden">
          <SpacetimeGrid />
          <Parallax speed={0.12} className="pointer-events-none absolute -bottom-48 -left-44 hidden w-[34rem] opacity-[0.2] lg:block">
            <Orrery className="h-auto w-full" />
          </Parallax>

          <div className="relative mx-auto grid grid-cols-1 max-w-6xl items-center gap-12 px-6 sm:px-8 lg:px-5 pb-20 pt-16 md:pb-28 md:pt-20 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h1 className={`${s.display} text-[clamp(3rem,6.2vw,5.6rem)] leading-[1]`}>
                <span className={`${s.rise} block`} style={{ animationDelay: "0.1s" }}>
                  Learn physics
                </span>
                <span className={`${s.rise} block italic`} style={{ animationDelay: "0.25s" }}>
                  the way it was discovered.
                </span>
              </h1>
              <p className={`${s.rise} mt-7 max-w-lg text-xl leading-relaxed text-[var(--ink)]/80`} style={{ animationDelay: "0.4s" }}>
                Small groups and one-to-one lessons for IB, A-level and first-year university physics with {TUTOR.name}, in Copenhagen, in Malmö or online. Every topic starts with the experiment
                that changed someone&apos;s mind, then the equations follow.
              </p>
              <div className={`${s.rise} mt-9 flex flex-wrap items-center gap-5`} style={{ animationDelay: "0.55s" }}>
                <a href="#timetable" className={primary}>
                  See groups and free seats
                </a>
                <a href="#labs" className="text-lg font-semibold underline decoration-[var(--gold-deep)] decoration-2 underline-offset-[6px] hover:text-[var(--accent)]">
                  Try an experiment
                </a>
              </div>
              <p className={`${s.script} mt-12 hidden max-w-xs -rotate-2 text-2xl leading-snug text-[var(--accent)] md:block`}>
                move your cursor: that&apos;s a mass bending spacetime, as Einstein described it
              </p>
            </div>

            {/* The portraits, pinned at angles; each drifts at its own depth. */}
            <div className="relative mx-auto aspect-[1/1.12] w-full max-w-[34rem]">
              {HERO_PHOTOS.map((p, i) => (
                <Parallax key={p.id} speed={p.speed} mouse={p.mouse} desktopOnly className={`absolute ${p.w}`} style={{ left: p.x, top: p.y, zIndex: i + 1 }}>
                  <Photo src={portrait(p.id)} name={p.name} caption={p.caption} tilt={p.tilt} priority />
                </Parallax>
              ))}
            </div>
          </div>
        </section>

        {/* The scientists behind each topic. */}
        <section id="minds" className={`${s.ledger} relative scroll-mt-20 border-y border-[var(--rule)]`}>
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-5 py-20 md:py-28">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
              <SectionTitle>The company you&apos;ll keep.</SectionTitle>
              <p className="text-xl leading-relaxed text-[var(--muted)]">
                Each course follows the people who got there first. You&apos;ll redo their reasoning, and often their experiments, before you meet their equations.
              </p>
            </div>
            <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-4 md:gap-x-10">
              {SCIENTISTS.map((sc, i) => (
                <li key={sc.id}>
                  <Parallax speed={i % 2 ? 0.07 : -0.04} desktopOnly>
                    <Photo src={portrait(sc.id)} name={sc.name} tilt={[-2.5, 1.8, -1.2, 2.6][i % 4]} tape={i % 3 !== 1} />
                  </Parallax>
                  <h3 className={`${s.display} mt-6 text-2xl leading-tight`}>{sc.name}</h3>
                  <p className={`${s.smallcaps} text-[var(--gold-deep)]`}>{sc.years}</p>
                  <p className="mt-2 leading-relaxed text-[var(--ink)]/80">{sc.idea}</p>
                  <p className="mt-2 text-sm italic text-[var(--accent)]">In our course: {sc.lesson}</p>
                </li>
              ))}
            </ul>
            <p className="mt-14 text-sm text-[var(--muted)]">Portraits are public domain, from Wikimedia Commons.</p>
          </div>
        </section>

        {/* A letter from the tutor. */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid grid-cols-1 max-w-6xl gap-12 px-6 sm:px-8 lg:px-5 py-20 md:grid-cols-[1fr_1.4fr] md:items-center md:py-28">
            <div className="relative mx-auto w-64 md:w-72">
              <div className={`${s.photo} rotate-[-3deg]`}>
                <div className={`${s.graph} grid aspect-[4/5] place-items-center p-5`}>
                  <Orrery className="h-auto w-full" />
                </div>
                <p className={`${s.script} absolute inset-x-0 bottom-1.5 text-center text-[15px]`}>from Clara&apos;s notebook</p>
              </div>
              <WaxSeal className="absolute -bottom-8 -right-8 w-28 rotate-12 drop-shadow-[0_6px_8px_rgba(60,20,20,0.4)]" />
            </div>
            <div>
              <SectionTitle>Dear future physicist,</SectionTitle>
              <div className="mt-6 max-w-2xl space-y-4 text-xl leading-relaxed text-[var(--ink)]/85">
                <p>
                  I did my PhD at Lund on how electrons move through very cold metals, and I&apos;ve spent twelve years since then showing students that physics is a
                  story about people trying to explain what they saw.
                </p>
                <p>So we start where they started: a swinging lamp, a compass needle, a strange glow on a photographic plate. The equations come after, and they stick.</p>
              </div>
              <p className={`${s.script} mt-6 text-4xl text-[var(--accent)]`}>Clara Lindqvist</p>
              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
                {[
                  ["Lund University", "PhD, condensed matter"],
                  ["12 years", "teaching IB and A-level"],
                  ["IB examiner", "since 2019"],
                  ["3 languages", "English, Swedish, Danish"],
                ].map(([v, l]) => (
                  <div key={v} className="border-t border-[var(--gold-deep)] pt-3">
                    <dt className={`${s.display} text-xl`}>{v}</dt>
                    <dd className="mt-0.5 text-[var(--muted)]">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* The laboratory. */}
        <section id="labs" className={`${s.ledger} scroll-mt-20 border-y border-[var(--rule)]`}>
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-5 py-20 md:py-28">
            <SectionTitle note="The same experiments we run in sessions. Drag a slider and the equation underneath updates with you.">The laboratory.</SectionTitle>
            <div className="mt-10">
              <Labs />
            </div>
          </div>
        </section>

        {/* Courses, bound in leather. */}
        <section id="courses" className={`${s.leather} relative scroll-mt-20 overflow-hidden`}>
          <span className={s.tooled} aria-hidden />
          <div className="relative mx-auto max-w-6xl px-9 py-20 sm:px-10 md:py-28 lg:px-12">
            <SectionTitle light note="Groups of six at most, so nobody hides at the back. Prices include every recording, problem set and formula sheet.">
              Three ways in.
            </SectionTitle>
            <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
              {COURSES.map((c) => {
                const Art = ART[c.art];
                return (
                  <article key={c.id} className="flex flex-col">
                    {/* A plain frame, no parallax: the drawing keeps its own 4:3 shape on every phone. */}
                    <div className="border border-[var(--gold)]/40 p-4">
                      <Art />
                    </div>
                    <h3 className={`${s.display} mt-6 text-3xl`}>{c.name}</h3>
                    <p className={`${s.smallcaps} text-[var(--gold)]`}>{c.who}</p>
                    <p className="mt-3 text-lg leading-relaxed text-[#f1e6cc]/80">{c.body}</p>
                    <p className="mt-4 italic text-[#f1e6cc]/60">{c.topics.join(", ")}</p>
                    <p className="mt-auto pt-6">
                      <span className={`${s.display} text-5xl text-[var(--gold)]`}>€{c.price}</span> <span className="text-lg text-[#f1e6cc]/70">a {c.per}</span>
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timetable and sign-up. */}
        <section id="timetable" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-5 py-20 md:py-28">
            <SectionTitle note="Spring term starts 12 January. Pick a group and the first session is on us.">Groups and free seats.</SectionTitle>
            <div className="mt-10">
              <Timetable />
            </div>
          </div>
        </section>

        {/* Between sessions: the online side, with the parents' report as a slip of paper. */}
        <section id="online" className={`${s.leather} relative scroll-mt-20 overflow-hidden`}>
          <span className={s.tooled} aria-hidden />
          {/* Large screens: the prism sits above the text. Phones get a small one in the flow, so it never crosses the words. */}
          <Parallax speed={0.2} className="pointer-events-none absolute -left-24 top-10 hidden w-[46rem] max-w-none opacity-80 lg:block">
            <Prism className="h-auto w-full" />
          </Parallax>
          <div className="relative mx-auto grid grid-cols-1 max-w-6xl items-center gap-14 px-9 py-20 sm:px-10 lg:px-12 md:py-28 lg:grid-cols-[1.1fr_1fr]">
            <div className="lg:pt-48">
              <Prism className="mb-8 h-auto w-full max-w-xs opacity-90 lg:hidden" />
              <SectionTitle light note="Everything a student needs during the week, on their phone, in one place.">
                Between sessions.
              </SectionTitle>
              <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {BETWEEN.map((b) => (
                  <li key={b.title} className="border-l border-[var(--gold)] pl-4">
                    <h3 className={`${s.display} text-2xl`}>{b.title}</h3>
                    <p className="mt-1.5 text-lg leading-relaxed text-[#f1e6cc]/75">{b.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <Parallax speed={-0.06} rotate={0.0012} className="mx-auto w-full max-w-sm">
              <figure>
                <div className="bg-[#f6efdf] p-6 text-[var(--ink)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
                  <div className="flex items-baseline justify-between border-b border-[var(--rule)] pb-3">
                    <p className={`${s.display} text-xl`}>Sunday report</p>
                    <p className="text-sm italic text-[var(--muted)]">week 14</p>
                  </div>
                  <p className={`${s.display} mt-4 text-3xl`}>{REPORT.student}</p>
                  <p className="text-[var(--muted)]">{REPORT.course}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="border border-[var(--rule)] p-4">
                      <p className="text-sm text-[var(--muted)]">Attended</p>
                      <p className={`${s.display} mt-1 text-4xl tabular-nums`}>{REPORT.attended}</p>
                    </div>
                    <div className="bg-[var(--accent)] p-4 text-[var(--paper)]">
                      <p className="text-sm text-[var(--paper)]/75">This week&apos;s set</p>
                      <p className={`${s.display} mt-1 text-4xl tabular-nums`}>{REPORT.score}</p>
                    </div>
                  </div>
                  <p className="mt-6 text-sm text-[var(--muted)]">Problem-set scores, last five weeks</p>
                  <div className="mt-3 flex h-28 items-end gap-2.5" aria-hidden>
                    {REPORT.weeks.map((w, i) => (
                      <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                        <div className={`w-full ${i === REPORT.weeks.length - 1 ? "bg-[var(--accent)]" : "bg-[var(--rule)]"}`} style={{ height: `${w}%` }} />
                        <span className="text-xs tabular-nums text-[var(--muted)]">{w}</span>
                      </div>
                    ))}
                  </div>
                  <p className={`${s.script} mt-5 text-xl leading-snug text-[var(--accent)]`}>{REPORT.note}</p>
                </div>
                <figcaption className="mt-4 text-center italic text-[#f1e6cc]/60">What parents get by email every Sunday evening</figcaption>
              </figure>
            </Parallax>
          </div>
        </section>

        {/* The tutor's side: a window onto the dashboard, with a way in. */}
        <section id="dashboard" className="scroll-mt-20 border-b border-[var(--rule)]">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-5 py-20 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionTitle note="Upload a lesson from the phone and students have it in seconds. See who's paid, who's watching, and the month's income without a spreadsheet.">
                Clara&apos;s side of it.
              </SectionTitle>
              <Link href="/demos/madar/dashboard" className={primary}>
                Open the tutor dashboard
              </Link>
            </div>

            <figure className="mt-12 overflow-hidden rounded-md bg-[#f6efdf] shadow-[0_40px_90px_-40px_rgba(60,40,20,0.6)] ring-1 ring-[var(--rule)]">
              <div className="flex items-center gap-2 border-b border-[var(--rule)] px-5 py-3" aria-hidden>
                <span className="size-3 rounded-full bg-[#c96a5a]" />
                <span className="size-3 rounded-full bg-[#d6b45e]" />
                <span className="size-3 rounded-full bg-[#8fa66a]" />
                <span className="ml-3 rounded-sm bg-[var(--paper)] px-3 py-1 text-xs text-[var(--muted)]">madar.example/dashboard</span>
              </div>
              <div className="grid grid-cols-1 gap-5 p-5 md:p-7">
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {KPIS.map((k, i) => (
                    <div key={k.label} className={`rounded-sm p-4 ${i === 0 ? `${s.leather}` : "bg-[var(--paper)]"}`}>
                      <p className={`text-sm ${i === 0 ? "text-[#f1e6cc]/70" : "text-[var(--muted)]"}`}>{k.label}</p>
                      <p className={`${s.display} mt-1 text-3xl tabular-nums ${i === 0 ? "text-[var(--gold)]" : ""}`}>{k.value}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
                  <div>
                    <p className="font-semibold">Latest lessons</p>
                    <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
                      {VIDEOS.slice(0, 3).map((v, i) => (
                        <div key={v.id} className={i === 2 ? "hidden md:block" : ""}>
                          <VideoThumb video={v} />
                          <p className="mt-1.5 line-clamp-1 text-sm font-semibold">{v.title}</p>
                          <p className="text-xs text-[var(--muted)]">{num(v.views)} views</p>
                        </div>
                      ))}
                    </div>
                    <ul className="mt-4 divide-y divide-[var(--rule)] ring-1 ring-[var(--rule)]">
                      {FILES.slice(0, 3).map((f) => (
                        <li key={f.id} className="flex items-center gap-3 px-4 py-2.5">
                          <span className="bg-[var(--ink)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--paper)]">{f.kind}</span>
                          <span className="min-w-0 flex-1 truncate font-medium">{f.name}</span>
                          <span className="shrink-0 text-sm tabular-nums text-[var(--muted)]">{num(f.downloads)} downloads</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[var(--paper)] p-5">
                    <p className="font-semibold">Income, last six months</p>
                    <div className="mt-5">
                      <RevenueBars />
                    </div>
                    <p className="mt-4 bg-[#f6efdf] p-3 text-sm leading-relaxed">
                      <span className="font-semibold text-[#3f6b3a]">+€160</span> Freja Nielsen paid for December by MobilePay, 4 minutes ago
                    </p>
                  </div>
                </div>
              </div>
            </figure>
            <p className="mt-5 text-center text-[var(--muted)]">
              Sign in with <span className="font-semibold text-[var(--ink)]">{DEMO_LOGIN.email}</span> and <span className="font-semibold text-[var(--ink)]">{DEMO_LOGIN.password}</span>.
              Every number in it is sample data.
            </p>
          </div>
        </section>

        {/* Results. */}
        <section id="results" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-5 py-20 md:py-28">
            <SectionTitle note="A few of last summer's results, shared with the students' permission.">Class of 2026.</SectionTitle>
            <WaveRule className="mt-10 text-[var(--gold-deep)]" />
            <ul className="grid grid-cols-2 lg:grid-cols-4">
              {RESULTS.map((r, i) => (
                <li key={r.name} className={`py-8 ${i % 2 ? "border-l border-[var(--rule)] pl-5" : ""} ${i ? "lg:border-l lg:border-[var(--rule)] lg:pl-6" : ""}`}>
                  <p className={`${s.display} text-7xl leading-none md:text-8xl ${i === 0 ? "text-[var(--accent)]" : ""}`}>{r.grade}</p>
                  <p className={`${s.smallcaps} mt-1 text-[var(--gold-deep)]`}>{r.scale}</p>
                  <p className={`${s.display} mt-5 text-2xl`}>{r.name}</p>
                  <p className="text-[var(--muted)]">{r.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {VOICES.map((v) => (
                <figure key={v.who}>
                  <blockquote className={`${s.display} text-[1.7rem] italic leading-snug`}>&ldquo;{v.quote}&rdquo;</blockquote>
                  <figcaption className="mt-4 text-[var(--muted)]">{v.who}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ. */}
        <section id="faq" className="scroll-mt-20 border-t border-[var(--rule)]">
          <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-6 sm:px-8 lg:px-5 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
            <SectionTitle>Questions parents ask.</SectionTitle>
            <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
                    <span className={s.display}>{f.q}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-[var(--ink)] text-lg transition-transform group-open:rotate-45 group-open:bg-[var(--accent)] group-open:text-[var(--paper)] group-open:ring-[var(--accent)]" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl text-xl leading-relaxed text-[var(--ink)]/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call, sealed. */}
        <section className="px-6 pb-20 sm:px-8 lg:px-5">
          <div className={`${s.leather} relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 overflow-hidden p-10 md:flex-row md:items-center md:p-16`}>
            <span className={s.tooled} aria-hidden />
            <Parallax speed={0.08} mouse={10} className="pointer-events-none absolute -right-16 -top-24 w-72 opacity-20 md:w-96">
              <OrbitArt />
            </Parallax>
            <div className="relative flex items-center gap-6">
              <WaxSeal className="hidden w-24 shrink-0 -rotate-6 sm:block" />
              <h2 className={`${s.display} text-4xl leading-tight md:text-6xl`}>
                The first session
                <br />
                <span className="italic">is on us.</span>
              </h2>
            </div>
            <a href="#timetable" className={`${primary} relative`}>
              Pick a group
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-double border-[var(--gold-deep)]/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-[var(--muted)] sm:px-8 lg:px-5">
          <Logo />
          <p>{TUTOR.email}, Nørrebrogade 52, 2200 København N</p>
          <p className="text-sm">Madar, Dr. Clara Lindqvist, the students and every number here are sample content for a demo.</p>
        </div>
      </footer>
    </div>
  );
}
