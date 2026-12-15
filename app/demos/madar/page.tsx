import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import { BellRing, ClipboardCheck, Download, FileText, PlayCircle } from "lucide-react";
import Link from "next/link";
import { DemoBar } from "@/components/demos/DemoBar";
import { FAQ, PARENTS, RESULTS } from "./data";
import { DEMO_LOGIN, FILES, KPIS, VIDEOS, egp } from "./dashboard-data";
import { RevenueBars, VideoThumb } from "./TeacherDashboard";
import { GroupsAndBooking } from "./GroupsAndBooking";
import { Orbit } from "./Orbit";

// One family, used at its extremes: 900 for display, 400 to 600 for reading.
const font = Alexandria({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "800", "900"] });

export const metadata: Metadata = {
  title: "مدار — أ. يوسف سالم للفيزياء — ديمو موقع مدرّس",
  description: "ديمو موقع مدرّس: المجموعات والمواعيد، حجز على واتساب، منصة أونلاين، ونتايج الطلاب.",
};

const ONLINE = [
  { icon: PlayCircle, title: "كل حصة متسجلة", body: "لو فاتتك حصة أو عايز تراجع، الفيديو بينزل على المنصة في نفس اليوم." },
  { icon: ClipboardCheck, title: "امتحان كل أسبوع", body: "بيتصحح لوحده، والطالب يعرف غلط فين بالشرح." },
  { icon: BellRing, title: "تقرير لولي الأمر", body: "الحضور والدرجات بيوصلوا لولي الأمر كل أسبوع من غير ما يسأل." },
  { icon: FileText, title: "مذكرات وبنك أسئلة", body: "مذكرة لكل فصل، وأسئلة بنظام الامتحان الجديد." },
];

const WEEKS = [14, 16, 15, 18, 19];

export default function MadarPage() {
  return (
    <div className={`${font.className} min-h-dvh bg-white text-[#0B0B0F] [--accent:#2347FF]`}>
      <DemoBar name="مدرّس فيزياء (مدار)" />

      <header className="sticky top-0 z-40 border-b border-[#EDEDF0] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="#top" className="flex items-center gap-3">
            <span className="text-3xl font-black">مدار</span>
            <span className="hidden border-s border-[#DADAE0] ps-3 text-sm text-[#5C5C66] sm:inline">أ. يوسف سالم · فيزياء ثانوي</span>
          </a>
          <nav className="hidden gap-8 text-[15px] font-medium text-[#3A3A44] md:flex">
            <a href="#groups" className="hover:text-[var(--accent)]">المواعيد</a>
            <a href="#online" className="hover:text-[var(--accent)]">المنصة</a>
            <a href="#dashboard" className="hover:text-[var(--accent)]">لوحة التحكم</a>
            <a href="#results" className="hover:text-[var(--accent)]">النتايج</a>
            <a href="#faq" className="hover:text-[var(--accent)]">أسئلة</a>
          </nav>
          <a href="#groups" className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-extrabold text-white hover:brightness-110">
            احجز مكانك
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero: the type is the design, the orbit is the brand. */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="font-semibold text-[var(--accent)]">فيزياء الثانوية العامة، سنتر وأونلاين</p>
              <h1 className="mt-5 text-[clamp(3.2rem,9vw,7rem)] font-black leading-[1.2]">
                الفيزيا هتفهمها،
                <br />
                <span className="text-[#C4C4CE]">مش هتحفظها.</span>
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#5C5C66] md:text-xl">
                شرح بالأمثلة من حياتك، وامتحان كل أسبوع، ومتابعة لولي الأمر. مجموعات في المعادي ومدينة نصر، وأونلاين لأي مكان.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#groups" className="rounded-full bg-[var(--accent)] px-8 py-4 text-lg font-extrabold text-white hover:brightness-110">
                  شوف المواعيد واحجز
                </a>
                <a href="#online" className="rounded-full border-2 border-[#0B0B0F] px-8 py-3.5 text-lg font-extrabold hover:bg-[#0B0B0F] hover:text-white">
                  المنصة الأونلاين
                </a>
              </div>
            </div>
            <Orbit />
          </div>

          <dl className="mx-auto grid max-w-6xl grid-cols-3 border-y border-[#EDEDF0] px-5">
            {[
              ["12", "سنة تدريس"],
              ["+1,200", "طالب السنة اللي فاتت"],
              ["4.9", "تقييم الطلاب"],
            ].map(([v, l], i) => (
              <div key={l} className={`flex flex-col-reverse py-7 md:py-9 ${i ? "border-s border-[#EDEDF0] ps-5 md:ps-8" : ""}`}>
                <dt className="mt-1 text-sm text-[#5C5C66] md:text-base">{l}</dt>
                <dd className="text-right text-4xl font-black md:text-6xl" dir="ltr">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Groups + booking */}
        <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <GroupsAndBooking />
        </section>

        {/* Online platform, with the parent report drawn as the real screen */}
        <section id="online" className="scroll-mt-20 border-t border-[#EDEDF0]">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-2">
            <div>
              <h2 className="text-5xl font-black leading-[1.2] md:text-6xl">المنصة الأونلاين</h2>
              <p className="mt-4 max-w-md text-lg text-[#5C5C66]">كل اللي الطالب محتاجه بين الحصص، في مكان واحد على موبايله.</p>
              <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
                {ONLINE.map(({ icon: Icon, title, body }) => (
                  <li key={title}>
                    <Icon size={26} strokeWidth={2.2} className="text-[var(--accent)]" aria-hidden />
                    <h3 className="mt-3 text-xl font-extrabold">{title}</h3>
                    <p className="mt-1.5 leading-relaxed text-[#5C5C66]">{body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="mx-auto w-full max-w-sm">
              <div className="rounded-[2.5rem] border border-[#E4E4EA] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(35,71,255,0.35)]">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#5C5C66]">تقرير الأسبوع</p>
                  <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-white">جديد</span>
                </div>
                <p className="mt-3 text-2xl font-black">مريم عادل</p>
                <p className="text-sm text-[#5C5C66]">تالتة ثانوي · مجموعة السبت 4:00</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F4F5FF] p-4">
                    <p className="text-xs text-[#5C5C66]">الحضور</p>
                    <p className="mt-1 text-right text-3xl font-black" dir="ltr">
                      10/10
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[var(--accent)] p-4 text-white">
                    <p className="text-xs text-white/75">امتحان الأسبوع</p>
                    <p className="mt-1 text-right text-3xl font-black" dir="ltr">
                      19/20
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-xs font-semibold text-[#5C5C66]">درجات آخر 5 امتحانات من 20</p>
                <div className="mt-3 flex h-28 items-end gap-2.5" dir="ltr" aria-hidden>
                  {WEEKS.map((s, i) => (
                    <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <div
                        className={`w-full rounded-lg ${i === WEEKS.length - 1 ? "bg-[var(--accent)]" : "bg-[#DCE1FF]"}`}
                        style={{ height: `${(s / 20) * 100}%` }}
                      />
                      <span className="text-[10px] text-[#8A8A94]">{s}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 rounded-2xl border border-[#EDEDF0] p-3 text-sm leading-relaxed">اتبعت لولي الأمر على واتساب الساعة 9 بالليل.</p>
              </div>
              <figcaption className="mt-4 text-center text-sm text-[#8A8A94]">ده اللي بيوصل لولي الأمر كل أسبوع</figcaption>
            </figure>
          </div>
        </section>

        {/* The teacher's side: what the dashboard looks like, with a way in */}
        <section id="dashboard" className="scroll-mt-20 border-t border-[#EDEDF0] bg-[#F6F7FB]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-semibold text-[var(--accent)]">للمدرس نفسه</p>
                <h2 className="mt-3 text-5xl font-black leading-[1.2] md:text-6xl">لوحة تحكمك</h2>
                <p className="mt-4 max-w-xl text-lg text-[#5C5C66]">
                  ترفع الحصة من موبايلك فتنزل للطلاب في ثواني، وتشوف مين اشترك ومين دفع ودخلك الشهر ده، من غير كشكول ولا حسابات.
                </p>
              </div>
              <Link href="/demos/madar/dashboard" className="rounded-full bg-[var(--accent)] px-7 py-3.5 text-lg font-extrabold text-white hover:brightness-110">
                جرّب لوحة التحكم
              </Link>
            </div>

            {/* A window onto the dashboard, drawn from the same sample data */}
            <figure className="mt-12 overflow-hidden rounded-[2rem] border border-[#E4E4EA] bg-white shadow-[0_40px_100px_-40px_rgba(35,71,255,0.45)]">
              <div className="flex items-center gap-2 border-b border-[#EDEDF0] px-5 py-3" dir="ltr" aria-hidden>
                <span className="size-3 rounded-full bg-[#FF5F57]" />
                <span className="size-3 rounded-full bg-[#FEBC2E]" />
                <span className="size-3 rounded-full bg-[#28C840]" />
                <span className="ms-3 rounded-full bg-[#F4F5FF] px-3 py-1 text-xs text-[#5C5C66]">madar.example/dashboard</span>
              </div>
              <div className="grid gap-5 p-5 md:p-7">
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {KPIS.map((k, i) => (
                    <div key={k.label} className={`rounded-2xl p-4 ${i === 0 ? "bg-[var(--accent)] text-white" : "bg-[#F6F7FB]"}`}>
                      <p className={`text-xs ${i === 0 ? "text-white/80" : "text-[#5C5C66]"}`}>{k.label}</p>
                      <p className="mt-1 text-2xl font-black md:text-3xl">
                        <span dir="ltr">{k.value}</span> <span className="text-sm font-bold">{k.unit}</span>
                      </p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
                  <div>
                    <p className="text-sm font-black">آخر الفيديوهات اللي اترفعت</p>
                    <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
                      {VIDEOS.slice(0, 3).map((v, i) => (
                        <div key={v.id} className={i === 2 ? "hidden md:block" : ""}>
                          <VideoThumb video={v} index={i} />
                          <p className="mt-1.5 line-clamp-1 text-xs font-bold">{v.title}</p>
                          <p className="text-[11px] text-[#8A8A94]">
                            <span dir="ltr">{egp(v.views)}</span> مشاهدة
                          </p>
                        </div>
                      ))}
                    </div>
                    <ul className="mt-4 divide-y divide-[#EDEDF0] rounded-2xl border border-[#EDEDF0]">
                      {FILES.slice(0, 3).map((f) => (
                        <li key={f.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                          <FileText size={18} className="shrink-0 text-[var(--accent)]" aria-hidden />
                          <span className="min-w-0 flex-1 truncate font-semibold">{f.name}</span>
                          <span className="flex shrink-0 items-center gap-1 text-xs text-[#5C5C66]">
                            <Download size={13} aria-hidden /> <span dir="ltr">{egp(f.downloads)}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#F6F7FB] p-5">
                    <p className="text-sm font-black">الدخل آخر 6 شهور</p>
                    <div className="mt-5">
                      <RevenueBars />
                    </div>
                    <p className="mt-4 rounded-xl bg-white p-3 text-xs leading-relaxed">
                      <span className="font-black text-emerald-600">+350 ج.م</span> مريم عادل دفعت اشتراك ديسمبر من 4 دقايق
                    </p>
                  </div>
                </div>
              </div>
            </figure>
            <p className="mt-5 text-center text-sm text-[#8A8A94]">
              ادخل بـ <span dir="ltr" className="font-bold text-[#3A3A44]">{DEMO_LOGIN.email}</span> و{" "}
              <span dir="ltr" className="font-bold text-[#3A3A44]">{DEMO_LOGIN.password}</span>. الأرقام كلها أمثلة للديمو.
            </p>
          </div>
        </section>

        {/* Results */}
        <section id="results" className="scroll-mt-20 border-t border-[#EDEDF0]">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="text-5xl font-black leading-[1.2] md:text-6xl">لوحة الشرف</h2>
            <p className="mt-4 text-lg text-[#5C5C66]">أعلى الدرجات في امتحان الفيزيا، دفعة 2026.</p>
            <ul className="mt-12 grid grid-cols-2 border-t-2 border-[#0B0B0F] lg:grid-cols-4">
              {RESULTS.map((r, i) => (
                <li key={r.name} className={`py-7 ${i % 2 ? "border-s border-[#EDEDF0] ps-5" : ""} ${i ? "lg:border-s lg:border-[#EDEDF0] lg:ps-6" : ""}`}>
                  <p className="text-right text-5xl font-black leading-[1.2] md:text-6xl" dir="ltr">
                    <span className="text-2xl text-[#C4C4CE] md:text-3xl">60/</span>
                    <span className={i === 0 ? "text-[var(--accent)]" : ""}>{r.score.split(" / ")[0]}</span>
                  </p>
                  <p className="mt-4 text-lg font-extrabold">{r.name}</p>
                  <p className="text-sm text-[#5C5C66]">{r.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {PARENTS.map((p) => (
                <figure key={p.who} className="border-s-4 border-[var(--accent)] ps-6">
                  <blockquote className="text-2xl font-semibold leading-relaxed">«{p.quote}»</blockquote>
                  <figcaption className="mt-4 text-sm text-[#5C5C66]">{p.who}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-[#EDEDF0]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-5xl font-black leading-[1.2] md:text-6xl">أسئلة بتتسأل كتير</h2>
            <div className="divide-y divide-[#EDEDF0] border-y border-[#EDEDF0]">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-extrabold">
                    {f.q}
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-[#0B0B0F] text-lg transition-transform group-open:rotate-45 group-open:border-[var(--accent)] group-open:text-[var(--accent)]"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#5C5C66]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[2.5rem] bg-[var(--accent)] p-8 text-white md:flex-row md:items-end md:p-14">
            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              الأماكن بتخلص
              <br />
              قبل الدراسة.
            </h2>
            <a href="#groups" className="rounded-full bg-white px-8 py-4 text-lg font-extrabold text-[var(--accent)] hover:bg-[#F4F5FF]">
              احجز مكانك دلوقتي
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#EDEDF0]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-[#5C5C66]">
          <p className="text-2xl font-black text-[#0B0B0F]">مدار</p>
          <p>«مدار» و«أ. يوسف سالم» والطلاب والأرقام كلها أمثلة لديمو.</p>
        </div>
      </footer>
    </div>
  );
}
