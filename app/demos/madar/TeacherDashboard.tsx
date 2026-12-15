"use client";

import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Download,
  Eye,
  FileArchive,
  FileText,
  FolderUp,
  LayoutDashboard,
  LogOut,
  PlayCircle,
  Upload,
  Users,
  Wallet,
} from "lucide-react";
import {
  FILES,
  KPIS,
  PAYMENTS,
  REVENUE,
  TOP_STUDENTS,
  VIDEOS,
  egp,
  type DocFile,
  type Video,
} from "./dashboard-data";

type Tab = "home" | "videos" | "files" | "students";

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "home", label: "نظرة عامة", icon: LayoutDashboard },
  { id: "videos", label: "الفيديوهات", icon: PlayCircle },
  { id: "files", label: "الملفات والمذكرات", icon: FileText },
  { id: "students", label: "الطلاب والمدفوعات", icon: Users },
];

const FORMULAS = ["V = IR", "ΣI = 0", "ε = −N ΔΦ/Δt", "W = F·d", "v = u + at"];

/** A lesson thumbnail drawn in CSS: a coloured board, a formula, the length. */
export function VideoThumb({ video, index }: { video: Video; index: number }) {
  return (
    <div
      className="relative aspect-video overflow-hidden rounded-xl"
      style={{ background: `linear-gradient(135deg, hsl(${video.hue} 85% 52%), hsl(${video.hue + 30} 80% 30%))` }}
    >
      <span className="absolute inset-x-3 top-2.5 truncate font-mono text-sm font-bold text-white/85" dir="ltr">
        {FORMULAS[index % FORMULAS.length]}
      </span>
      <PlayCircle className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-white/90" strokeWidth={1.6} aria-hidden />
      <span className="absolute bottom-2 left-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-bold text-white" dir="ltr">
        {Math.floor(video.minutes / 60) ? `${Math.floor(video.minutes / 60)}:${String(video.minutes % 60).padStart(2, "0")}:00` : `${video.minutes}:00`}
      </span>
      {video.progress < 100 && (
        <div className="absolute inset-0 grid place-items-center bg-black/55 text-white">
          <div className="w-3/4 text-center">
            <p className="text-sm font-bold">بيترفع… {video.progress}%</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/25">
              <div className="h-full rounded-full bg-white transition-[width]" style={{ width: `${video.progress}%` }} />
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
            <span className={`text-[10px] font-bold ${last ? "text-[var(--accent)]" : "text-[#8A8A94]"}`} dir="ltr">
              {Math.round(r.value / 1000)}K
            </span>
            <div className={`w-full rounded-lg ${last ? "bg-[var(--accent)]" : "bg-[#DCE1FF]"}`} style={{ height: `${(r.value / max) * 100}%` }} />
            <span className="text-[11px] text-[#5C5C66]">{r.month}</span>
          </div>
        );
      })}
    </div>
  );
}

function fileIcon(kind: DocFile["kind"]) {
  return kind === "ZIP" ? FileArchive : FileText;
}

/**
 * The teacher's control panel, all on sample data. Uploads are acted out in
 * the browser (a progress bar, then the item goes live) and vanish on reload,
 * so a visitor can try everything and nothing is stored.
 */
export function TeacherDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("home");
  const [videos, setVideos] = useState<Video[]>(VIDEOS);
  const [files, setFiles] = useState<DocFile[]>(FILES);
  const [toast, setToast] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearInterval(t)), []);

  const say = (text: string) => {
    setToast(text);
    timers.current.push(window.setTimeout(() => setToast(null), 3200));
  };

  const uploadVideo = () => {
    const id = `new-${Date.now()}`;
    setTab("videos");
    setVideos((v) => [
      { id, title: "حصة النهارده: تطبيقات على قانون أوم", chapter: "الفصل الأول · الكهربية", grade: "تالتة ثانوي", minutes: 63, views: 0, progress: 0, uploaded: "دلوقتي", hue: 210 },
      ...v,
    ]);
    const t = window.setInterval(() => {
      setVideos((v) =>
        v.map((x) => {
          if (x.id !== id) return x;
          const next = Math.min(100, x.progress + 7 + Math.round(Math.random() * 9));
          if (next === 100) {
            window.clearInterval(t);
            say("الفيديو نزل للطلاب، ووصلهم إشعار على الموبايل.");
          }
          return { ...x, progress: next };
        }),
      );
    }, 260);
    timers.current.push(t);
  };

  const uploadFile = () => {
    setTab("files");
    setFiles((f) => [{ id: `f-${Date.now()}`, name: "مذكرة الفصل التاني — الحث (نسخة جديدة)", kind: "PDF", size: "3.4 MB", downloads: 0, grade: "تالتة ثانوي" }, ...f]);
    say("المذكرة اترفعت وبقت متاحة لطلاب تالتة ثانوي.");
  };

  const totalViews = videos.reduce((s, v) => s + v.views, 0);

  return (
    <div className="flex min-h-dvh bg-[#F6F7FB]">
      {/* Side rail */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-e border-[#EDEDF0] bg-white p-5 lg:flex">
        <p className="text-3xl font-black">مدار</p>
        <p className="mt-1 text-sm text-[#5C5C66]">لوحة تحكم أ. يوسف سالم</p>
        <nav className="mt-8 grid gap-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-start font-semibold transition-colors ${
                tab === id ? "bg-[var(--accent)] text-white" : "text-[#3A3A44] hover:bg-[#F4F5FF]"
              }`}
            >
              <Icon size={19} aria-hidden />
              {label}
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-[#F4F5FF] p-4 text-sm">
          <p className="font-bold">المساحة المستخدمة</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#DCE1FF]">
            <div className="h-full w-[38%] rounded-full bg-[var(--accent)]" />
          </div>
          <p className="mt-1.5 text-[#5C5C66]">
            <span dir="ltr">76 GB</span> من <span dir="ltr">200 GB</span>
          </p>
        </div>
        <button type="button" onClick={onLogout} className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#5C5C66] hover:text-[#0B0B0F]">
          <LogOut size={16} aria-hidden /> خروج
        </button>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-[#EDEDF0] bg-white/90 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:px-8">
            <div>
              <p className="text-sm text-[#5C5C66]">صباح الخير يا أستاذ يوسف 👋</p>
              <h1 className="text-xl font-black md:text-2xl">{TABS.find((t) => t.id === tab)?.label}</h1>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={uploadFile} className="flex items-center gap-2 rounded-full border-2 border-[#0B0B0F] px-4 py-2 text-sm font-extrabold hover:bg-[#0B0B0F] hover:text-white">
                <FolderUp size={17} aria-hidden /> ارفع ملف
              </button>
              <button type="button" onClick={uploadVideo} className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-white hover:brightness-110">
                <Upload size={17} aria-hidden /> ارفع فيديو
              </button>
            </div>
          </div>
          {/* Tabs on small screens */}
          <nav className="flex gap-1 overflow-x-auto px-4 pb-2.5 lg:hidden">
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold ${tab === id ? "bg-[var(--accent)] text-white" : "bg-[#F4F5FF] text-[#3A3A44]"}`}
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
                  <div key={k.label} className={`rounded-3xl p-5 ${i === 0 ? "bg-[var(--accent)] text-white" : "bg-white"}`}>
                    <p className={`text-sm ${i === 0 ? "text-white/80" : "text-[#5C5C66]"}`}>{k.label}</p>
                    <p className="mt-2 text-3xl font-black md:text-4xl">
                      <span dir="ltr">{k.value}</span> <span className="text-base font-bold">{k.unit}</span>
                    </p>
                    <p className={`mt-1.5 text-xs font-semibold ${i === 0 ? "text-white/85" : "text-emerald-600"}`}>{k.delta}</p>
                  </div>
                ))}
              </section>

              <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                <div className="rounded-3xl bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-lg font-black">
                      <BarChart3 size={20} className="text-[var(--accent)]" aria-hidden /> الدخل آخر 6 شهور
                    </h2>
                    <span className="rounded-full bg-[#F4F5FF] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                      <span dir="ltr">{egp(REVENUE.reduce((s, r) => s + r.value, 0))}</span> ج.م
                    </span>
                  </div>
                  <div className="mt-6">
                    <RevenueBars tall />
                  </div>
                </div>

                <div className="rounded-3xl bg-white p-6">
                  <h2 className="flex items-center gap-2 text-lg font-black">
                    <Wallet size={20} className="text-[var(--accent)]" aria-hidden /> آخر المدفوعات
                  </h2>
                  <ul className="mt-4 divide-y divide-[#EDEDF0]">
                    {PAYMENTS.slice(0, 4).map((p) => (
                      <li key={p.who + p.when} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-bold">{p.who}</p>
                          <p className="truncate text-xs text-[#5C5C66]">
                            {p.what} · {p.via}
                          </p>
                        </div>
                        <div className="text-end">
                          <p className="font-black text-emerald-600">
                            +<span dir="ltr">{egp(p.amount)}</span> ج.م
                          </p>
                          <p className="text-[11px] text-[#8A8A94]">{p.when}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="rounded-3xl bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black">آخر الفيديوهات اللي اترفعت</h2>
                  <button type="button" onClick={() => setTab("videos")} className="text-sm font-bold text-[var(--accent)] hover:underline">
                    كل الفيديوهات
                  </button>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {videos.slice(0, 4).map((v, i) => (
                    <div key={v.id}>
                      <VideoThumb video={v} index={i} />
                      <p className="mt-2 line-clamp-2 text-sm font-bold leading-snug">{v.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5C5C66]">
                        <Eye size={13} aria-hidden /> <span dir="ltr">{egp(v.views)}</span> مشاهدة · {v.uploaded}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {tab === "videos" && (
            <section>
              <p className="text-[#5C5C66]">
                <span dir="ltr">{videos.length}</span> فيديو · <span dir="ltr">{egp(totalViews)}</span> مشاهدة. كل فيديو محمي ومش بيتحمل، وبيتفتح للطالب المشترك بس.
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {videos.map((v, i) => (
                  <article key={v.id} className="rounded-3xl bg-white p-3">
                    <VideoThumb video={v} index={i} />
                    <div className="px-1.5 pb-1.5 pt-3">
                      <p className="text-xs font-bold text-[var(--accent)]">{v.chapter}</p>
                      <h3 className="mt-1 font-extrabold leading-snug">{v.title}</h3>
                      <div className="mt-3 flex items-center justify-between text-xs text-[#5C5C66]">
                        <span>{v.grade}</span>
                        {v.progress < 100 ? (
                          <span className="font-bold text-amber-600">بيترفع</span>
                        ) : (
                          <span className="flex items-center gap-1 font-bold text-emerald-600">
                            <CheckCircle2 size={14} aria-hidden /> متاح للطلاب
                          </span>
                        )}
                      </div>
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#8A8A94]">
                        <Eye size={13} aria-hidden /> <span dir="ltr">{egp(v.views)}</span> مشاهدة · {v.uploaded}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === "files" && (
            <section className="overflow-hidden rounded-3xl bg-white">
              <ul className="divide-y divide-[#EDEDF0]">
                {files.map((f) => {
                  const Icon = fileIcon(f.kind);
                  return (
                    <li key={f.id} className="flex items-center gap-4 px-5 py-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#F4F5FF] text-[var(--accent)]">
                        <Icon size={21} aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">{f.name}</p>
                        <p className="text-xs text-[#5C5C66]">
                          <span dir="ltr">
                            {f.kind} · {f.size}
                          </span>{" "}
                          · {f.grade}
                        </p>
                      </div>
                      <p className="flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#3A3A44]">
                        <Download size={16} aria-hidden /> <span dir="ltr">{egp(f.downloads)}</span>
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {tab === "students" && (
            <section className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-3xl bg-white p-6">
                <h2 className="text-lg font-black">الأوائل في امتحانات الشهر</h2>
                <ul className="mt-4 space-y-4">
                  {TOP_STUDENTS.map((s, i) => (
                    <li key={s.name} className="flex items-center gap-4">
                      <span className={`grid size-10 place-items-center rounded-full font-black ${i === 0 ? "bg-[var(--accent)] text-white" : "bg-[#F4F5FF]"}`}>{i + 1}</span>
                      <div className="flex-1">
                        <p className="font-bold">{s.name}</p>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#EDEDF0]">
                          <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${s.watched}%` }} />
                        </div>
                        <p className="mt-1 text-[11px] text-[#8A8A94]">شاف {s.watched}% من الفيديوهات</p>
                      </div>
                      <p className="text-xl font-black" dir="ltr">
                        {s.avg}/20
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-white p-6">
                <h2 className="text-lg font-black">كل المدفوعات النهارده</h2>
                <ul className="mt-4 divide-y divide-[#EDEDF0]">
                  {PAYMENTS.map((p) => (
                    <li key={p.who + p.when} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-bold">{p.who}</p>
                        <p className="truncate text-xs text-[#5C5C66]">
                          {p.what} · {p.via}
                        </p>
                      </div>
                      <p className="font-black text-emerald-600">
                        +<span dir="ltr">{egp(p.amount)}</span> ج.م
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <p className="text-center text-xs text-[#8A8A94]">
            ديمو: الأستاذ والطلاب والأرقام كلها أمثلة. اللي بترفعه هنا مش بيتحفظ، ولما تعمل ريفرش كل حاجة بترجع زي ما كانت.
          </p>
        </main>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0B0B0F] px-5 py-3 text-sm font-bold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
