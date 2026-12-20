"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, CalendarCheck, CheckCircle2, Download, Eye, FileArchive, FileText, FolderUp, LayoutDashboard, LogOut, PlayCircle, Upload, Users, Wallet } from "lucide-react";
import { FILES, KPIS, PAYMENTS, REVENUE, TOP_STUDENTS, VIDEOS, eur, num, type DocFile, type Video } from "./dashboard-data";
import { loadRequests, type BookingRequest } from "./requests";
import s from "./madar.module.css";

type Tab = "home" | "videos" | "files" | "students";

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "home", label: "Overview", icon: LayoutDashboard },
  { id: "videos", label: "Lessons", icon: PlayCircle },
  { id: "files", label: "Notes and files", icon: FileText },
  { id: "students", label: "Students", icon: Users },
];

const duration = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}:00` : `${m}:00`);

/** A lesson thumbnail drawn in CSS: a blueprint board with the lesson's key equation. */
export function VideoThumb({ video }: { video: Video }) {
  return (
    <div
      className="relative aspect-video overflow-hidden rounded-sm"
      style={{
        background: `radial-gradient(circle at 80% 20%, hsl(${video.hue} 55% 55% / 0.45), transparent 55%), linear-gradient(135deg, #4a3526, #241912)`,
      }}
    >
      <span className={`${s.formula} absolute inset-x-3 top-2.5 truncate text-base text-[#f1e6cc]/90`}>{video.formula}</span>
      <PlayCircle className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-[#f1e6cc]/90" strokeWidth={1.6} aria-hidden />
      <span className="absolute bottom-2 left-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#f1e6cc]">{duration(video.minutes)}</span>
      {video.progress < 100 && (
        <div className="absolute inset-0 grid place-items-center bg-[var(--ink)]/80 text-[#f1e6cc]">
          <div className="w-3/4 text-center">
            <p className="text-sm font-semibold tabular-nums">Uploading… {video.progress}%</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f6efdf]/25">
              <div className="h-full rounded-full bg-[var(--gold)] transition-[width]" style={{ width: `${video.progress}%` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Six months of income as bars, the current month highlighted. */
export function RevenueBars({ tall = false }: { tall?: boolean }) {
  const max = Math.max(...REVENUE.map((r) => r.value));
  return (
    <div className={`flex items-end gap-3 ${tall ? "h-48" : "h-32"}`} aria-hidden>
      {REVENUE.map((r, i) => {
        const last = i === REVENUE.length - 1;
        return (
          <div key={r.month} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className={`text-[10px] font-semibold tabular-nums ${last ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>€{(r.value / 1000).toFixed(1)}k</span>
            <div className={`w-full rounded-sm ${last ? "bg-[var(--gold)]" : "bg-[var(--rule)]"}`} style={{ height: `${(r.value / max) * 100}%` }} />
            <span className="text-[11px] text-[var(--muted)]">{r.month}</span>
          </div>
        );
      })}
    </div>
  );
}

const fileIcon = (kind: DocFile["kind"]) => (kind === "ZIP" ? FileArchive : FileText);

/**
 * The tutor's control panel, all on sample data. Uploads are acted out in
 * the browser (a progress bar, then the item goes live) and vanish on reload,
 * so a visitor can try everything and nothing is stored.
 */
export function TeacherDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("home");
  const [videos, setVideos] = useState<Video[]>(VIDEOS);
  const [files, setFiles] = useState<DocFile[]>(FILES);
  const [toast, setToast] = useState<string | null>(null);
  const [requests, setRequests] = useState<BookingRequest[]>([]);

  // Requests made on the demo site in this browser (see requests.ts).
  useEffect(() => {
    const read = () => setRequests(loadRequests());
    read();
    window.addEventListener("storage", read);
    window.addEventListener("focus", read);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("focus", read);
    };
  }, []);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearInterval(id));
  }, []);

  const say = (text: string) => {
    setToast(text);
    timers.current.push(window.setTimeout(() => setToast(null), 3400));
  };

  const uploadVideo = () => {
    const id = `new-${Date.now()}`;
    setTab("videos");
    setVideos((v) => [
      { id, title: "Today's session: Ohm's law in real circuits", topic: "Electricity", course: "A-level", minutes: 63, views: 0, progress: 0, uploaded: "Just now", formula: "V = IR", hue: 44 },
      ...v,
    ]);
    const t = window.setInterval(() => {
      setVideos((v) =>
        v.map((x) => {
          if (x.id !== id) return x;
          const next = Math.min(100, x.progress + 7 + Math.round(Math.random() * 9));
          if (next === 100) {
            window.clearInterval(t);
            say("Lesson published. Your A-level students just got a notification.");
          }
          return { ...x, progress: next };
        }),
      );
    }, 260);
    timers.current.push(t);
  };

  const uploadFile = () => {
    setTab("files");
    setFiles((f) => [{ id: `f-${Date.now()}`, name: "Magnetic flux: notes, new edition", kind: "PDF", size: "3.4 MB", downloads: 0, course: "IB HL" }, ...f]);
    say("Notes uploaded and shared with your IB HL students.");
  };

  const totalViews = videos.reduce((sum, v) => sum + v.views, 0);
  const title = TABS.find((t) => t.id === tab)?.label;

  return (
    <div className="flex min-h-dvh bg-[var(--paper)]">
      {/* Side rail */}
      <aside className={`${s.leather} sticky top-0 hidden h-dvh w-64 shrink-0 flex-col p-5 text-[#f1e6cc] lg:flex`}>
        <p className={`${s.display} text-4xl`}>Madar</p>
        <p className="mt-1 text-sm text-[#f1e6cc]/60">Clara Lindqvist&apos;s dashboard</p>
        <nav className="mt-8 grid gap-1" aria-label="Dashboard">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={tab === id ? "page" : undefined}
              onClick={() => setTab(id)}
              className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-left font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${
                tab === id ? "bg-[var(--gold)] text-[var(--ink)]" : "text-[#f1e6cc]/80 hover:bg-[#f6efdf]/10"
              }`}
            >
              <Icon size={19} aria-hidden />
              {label}
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-sm bg-[#f6efdf]/10 p-4 text-sm">
          <p className="font-semibold">Storage used</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f6efdf]/20">
            <div className="h-full w-[38%] rounded-full bg-[var(--gold)]" />
          </div>
          <p className="mt-1.5 text-[#f1e6cc]/60">76 GB of 200 GB</p>
        </div>
        <button type="button" onClick={onLogout} className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#f1e6cc]/60 hover:text-[#f1e6cc]">
          <LogOut size={16} aria-hidden /> Sign out
        </button>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[var(--paper)] lg:bg-[var(--paper)]/90 lg:backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:px-8">
            <div>
              <p className="text-sm text-[var(--muted)]">God morgen, Clara</p>
              <h1 className={`${s.display} text-2xl md:text-3xl`}>{title}</h1>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={uploadFile}
                className="flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-[var(--ink)] hover:bg-[var(--ink)] hover:text-[#f1e6cc]"
              >
                <FolderUp size={17} aria-hidden /> Upload notes
              </button>
              <button type="button" onClick={uploadVideo} className="flex items-center gap-2 rounded-sm bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--paper)] hover:brightness-110">
                <Upload size={17} aria-hidden /> Upload lesson
              </button>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-4 pb-2.5 lg:hidden" aria-label="Dashboard">
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-current={tab === id ? "page" : undefined}
                onClick={() => setTab(id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold ${tab === id ? "bg-[var(--ink)] text-[#f1e6cc]" : "bg-[#f6efdf] ring-1 ring-[var(--rule)]"}`}
              >
                {label}
              </button>
            ))}
          </nav>
        </header>

        <main className="space-y-6 px-5 py-6 md:px-8 md:py-8">
          {tab === "home" && (
            <>
              <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {KPIS.map((k, i) => (
                  <div key={k.label} className={`rounded-md p-5 ${i === 0 ? `${s.leather}` : "bg-[#f6efdf] ring-1 ring-[var(--rule)]"}`}>
                    <p className={`text-sm ${i === 0 ? "text-[#f1e6cc]/70" : "text-[var(--muted)]"}`}>{k.label}</p>
                    <p className={`${s.display} mt-2 text-4xl tabular-nums ${i === 0 ? "text-[var(--gold)]" : ""}`}>{k.value}</p>
                    <p className={`mt-1.5 text-xs font-semibold ${i === 0 ? "text-[#f1e6cc]/75" : "text-[#3f6b3a]"}`}>{k.delta}</p>
                  </div>
                ))}
              </section>

              <section className="rounded-md bg-[#f6efdf] p-6 ring-1 ring-[var(--rule)]">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                  <CalendarCheck size={20} aria-hidden /> Free-session requests
                  {requests.length > 0 && <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs text-[var(--paper)]">{requests.length} new</span>}
                </h2>
                {requests.length === 0 ? (
                  <p className="mt-3 text-sm text-[var(--muted)]">
                    No requests yet. Book a free session on the Madar site in this browser and it appears here. On a real site, requests reach you on every device and by email.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-[var(--rule)]">
                    {requests.map((r) => (
                      <li key={r.id} className="grid gap-1 py-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4">
                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {r.name} <span className="font-normal text-[var(--muted)]">· {r.email}</span>
                          </p>
                          <p className="truncate text-sm text-[var(--muted)]">{r.group}</p>
                          {r.note && <p className="mt-0.5 line-clamp-2 text-sm italic">{r.note}</p>}
                        </div>
                        <p className="text-xs text-[var(--muted)]">{new Date(r.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                <div className="rounded-md bg-[#f6efdf] p-6 ring-1 ring-[var(--rule)]">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <h2 className="flex items-center gap-2 text-lg font-semibold">
                      <BarChart3 size={20} aria-hidden /> Income, last six months
                    </h2>
                    <span className="rounded-full bg-[var(--paper)] px-3 py-1 text-xs font-semibold tabular-nums">{eur(REVENUE.reduce((sum, r) => sum + r.value, 0))} in total</span>
                  </div>
                  <div className="mt-6">
                    <RevenueBars tall />
                  </div>
                </div>

                <div className="rounded-md bg-[#f6efdf] p-6 ring-1 ring-[var(--rule)]">
                  <h2 className="flex items-center gap-2 text-lg font-semibold">
                    <Wallet size={20} aria-hidden /> Latest payments
                  </h2>
                  <ul className="mt-4 divide-y divide-[var(--rule)]">
                    {PAYMENTS.slice(0, 4).map((p) => (
                      <li key={p.who + p.when} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{p.who}</p>
                          <p className="truncate text-xs text-[var(--muted)]">
                            {p.what}, {p.via}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold tabular-nums text-[#3f6b3a]">+{eur(p.amount)}</p>
                          <p className="text-[11px] text-[var(--muted)]">{p.when}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="rounded-md bg-[#f6efdf] p-6 ring-1 ring-[var(--rule)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Latest lessons</h2>
                  <button type="button" onClick={() => setTab("videos")} className="text-sm font-semibold text-[var(--accent)] hover:underline">
                    All lessons
                  </button>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {videos.slice(0, 4).map((v) => (
                    <div key={v.id}>
                      <VideoThumb video={v} />
                      <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">{v.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--muted)]">
                        <Eye size={13} aria-hidden /> {num(v.views)} views, {v.uploaded}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {tab === "videos" && (
            <section>
              <p className="text-[var(--muted)]">
                {videos.length} lessons, {num(totalViews)} views. Lessons stream only to signed-in students and can&apos;t be downloaded.
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {videos.map((v) => (
                  <article key={v.id} className="rounded-md bg-[#f6efdf] p-3 ring-1 ring-[var(--rule)]">
                    <VideoThumb video={v} />
                    <div className="px-1.5 pb-1.5 pt-3">
                      <p className="text-xs font-semibold text-[var(--accent)]">{v.topic}</p>
                      <h3 className="mt-1 font-semibold leading-snug">{v.title}</h3>
                      <div className="mt-3 flex items-center justify-between text-xs text-[var(--muted)]">
                        <span>{v.course}</span>
                        {v.progress < 100 ? (
                          <span className="font-semibold text-[var(--gold-deep)]">Uploading</span>
                        ) : (
                          <span className="flex items-center gap-1 font-semibold text-[#3f6b3a]">
                            <CheckCircle2 size={14} aria-hidden /> Live for students
                          </span>
                        )}
                      </div>
                      <p className="mt-1 flex items-center gap-1 text-xs text-[var(--muted)]">
                        <Eye size={13} aria-hidden /> {num(v.views)} views, {v.uploaded}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === "files" && (
            <section className="overflow-hidden rounded-md bg-[#f6efdf] ring-1 ring-[var(--rule)]">
              <ul className="divide-y divide-[var(--rule)]">
                {files.map((f) => {
                  const Icon = fileIcon(f.kind);
                  return (
                    <li key={f.id} className="flex items-center gap-4 px-5 py-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[var(--ink)] text-[var(--gold)]">
                        <Icon size={21} aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{f.name}</p>
                        <p className="text-xs text-[var(--muted)]">
                          {f.kind}, {f.size}, {f.course}
                        </p>
                      </div>
                      <p className="flex shrink-0 items-center gap-1.5 text-sm font-semibold tabular-nums">
                        <Download size={16} aria-hidden /> {num(f.downloads)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {tab === "students" && (
            <section className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-md bg-[#f6efdf] p-6 ring-1 ring-[var(--rule)]">
                <h2 className="text-lg font-semibold">Best problem-set averages this month</h2>
                <ol className="mt-4 space-y-4">
                  {TOP_STUDENTS.map((st, i) => (
                    <li key={st.name} className="flex items-center gap-4">
                      <span className={`grid size-10 place-items-center rounded-full font-semibold ${i === 0 ? "bg-[var(--gold)]" : "bg-[var(--paper)]"}`}>{i + 1}</span>
                      <div className="flex-1">
                        <p className="font-semibold">{st.name}</p>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--rule)]">
                          <div className="h-full rounded-full bg-[var(--ink)]" style={{ width: `${st.watched}%` }} />
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--muted)]">Watched {st.watched}% of lessons</p>
                      </div>
                      <p className="text-xl font-semibold tabular-nums">{st.avg}%</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-md bg-[#f6efdf] p-6 ring-1 ring-[var(--rule)]">
                <h2 className="text-lg font-semibold">Today&apos;s payments</h2>
                <ul className="mt-4 divide-y divide-[var(--rule)]">
                  {PAYMENTS.map((p) => (
                    <li key={p.who + p.when} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{p.who}</p>
                        <p className="truncate text-xs text-[var(--muted)]">
                          {p.what}, {p.via}
                        </p>
                      </div>
                      <p className="font-semibold tabular-nums text-[#3f6b3a]">+{eur(p.amount)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <p className="text-center text-xs text-[var(--muted)]">
            Demo: the tutor, students and numbers are all made up. Uploads aren&apos;t stored, and everything resets when you reload.
          </p>
        </main>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[#f1e6cc] shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
