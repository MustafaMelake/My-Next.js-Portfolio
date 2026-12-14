import type { Metadata } from "next";
import Image from "next/image";
import { Readex_Pro } from "next/font/google";
import { BellRing, ClipboardCheck, FileText, PlayCircle } from "lucide-react";
import { DemoBar } from "@/components/demos/DemoBar";
import { FAQ, PARENTS, RESULTS } from "./data";
import { GroupsAndBooking } from "./GroupsAndBooking";

const font = Readex_Pro({ subsets: ["arabic", "latin"], weight: ["300", "400", "500", "600", "700"] });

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

export default function MadarPage() {
  return (
    <div className={`${font.className} min-h-dvh bg-white text-[#12201C]`}>
      <DemoBar name="مدرّس فيزياء (مدار)" />

      <header className="sticky top-0 z-40 border-b border-[#E3E9E6] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#1E3A33]">مدار</span>
            <span className="hidden text-sm text-[#4D5E58] sm:inline">أ. يوسف سالم · فيزياء ثانوي</span>
          </a>
          <nav className="hidden gap-7 text-[15px] font-medium text-[#33443F] md:flex">
            <a href="#groups" className="hover:text-[#1E3A33]">المواعيد</a>
            <a href="#online" className="hover:text-[#1E3A33]">المنصة</a>
            <a href="#results" className="hover:text-[#1E3A33]">النتايج</a>
            <a href="#faq" className="hover:text-[#1E3A33]">أسئلة</a>
          </nav>
          <a href="#groups" className="rounded-full bg-[#1E3A33] px-5 py-2.5 text-sm font-bold text-white">احجز مكانك</a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-[#1E3A33] text-white">
          <Image src="/demos/edu/hero.webp" alt="مدرّس بيشرح على السبورة" fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#1E3A33] via-[#1E3A33]/85 to-transparent" />
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-20 md:pb-28 md:pt-28">
            <p className="font-semibold text-[#F5D547]">فيزياء الثانوية العامة · سنتر وأونلاين</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[1.25] md:text-7xl md:leading-[1.2]">
              الفيزيا هتفهمها،
              <br />
              مش هتحفظها.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-[#DCE5E1]">
              شرح بالأمثلة من حياتك، وامتحان كل أسبوع، ومتابعة لولي الأمر. مجموعات في المعادي ومدينة نصر، وأونلاين لأي مكان.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#groups" className="rounded-full bg-[#F5D547] px-7 py-3.5 text-lg font-bold text-[#12201C]">شوف المواعيد واحجز</a>
              <a href="#online" className="rounded-full border-2 border-white/40 px-7 py-3 text-lg font-bold hover:bg-white/10">المنصة الأونلاين</a>
            </div>
            <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/20 pt-8">
              {[
                ["12", "سنة تدريس"],
                ["1,200+", "طالب السنة اللي فاتت"],
                ["4.9", "تقييم الطلاب"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-[#C9D6D1]">{l}</dt>
                  <dd className="text-3xl font-bold md:text-4xl" dir="ltr">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Groups + booking */}
        <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <GroupsAndBooking />
        </section>

        {/* Online */}
        <section id="online" className="scroll-mt-20 bg-[#F2F6F4]">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:py-28 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src="/demos/edu/zoom.webp" alt="طلاب في حصة أونلاين" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-4xl font-bold md:text-5xl">المنصة الأونلاين</h2>
              <p className="mt-3 text-lg text-[#4D5E58]">كل اللي الطالب محتاجه بين الحصص، في مكان واحد على موبايله.</p>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                {ONLINE.map(({ icon: Icon, title, body }) => (
                  <li key={title}>
                    <Icon size={28} className="text-[#1E3A33]" aria-hidden />
                    <h3 className="mt-3 text-lg font-bold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-[#4D5E58]">{body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Results */}
        <section id="results" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
            <h2 className="text-4xl font-bold md:text-5xl">لوحة الشرف</h2>
            <p className="mt-3 text-lg text-[#4D5E58]">أعلى الدرجات في امتحان الفيزيا، دفعة 2026.</p>
            <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {RESULTS.map((r) => (
                <li key={r.name} className="rounded-2xl border-2 border-[#E3E9E6] p-5">
                  <p className="text-3xl font-bold text-[#1E3A33]" dir="ltr">{r.score}</p>
                  <p className="mt-3 text-lg font-bold">{r.name}</p>
                  <p className="text-sm text-[#4D5E58]">{r.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {PARENTS.map((p) => (
                <figure key={p.who} className="rounded-[2rem] bg-[#FFF8D6] p-7">
                  <blockquote className="text-xl leading-relaxed">«{p.quote}»</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-[#4D5E58]">{p.who}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-[#E3E9E6]">
          <div className="mx-auto max-w-3xl px-4 py-20">
            <h2 className="text-4xl font-bold">أسئلة بتتسأل كتير</h2>
            <div className="mt-8 divide-y divide-[#E3E9E6] border-y border-[#E3E9E6]">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                    {f.q}
                    <span className="text-2xl text-[#1E3A33] transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-[#4D5E58]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#12201C] text-[#A9BBB4]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm">
          <p className="text-2xl font-bold text-white">مدار</p>
          <p>«مدار» و«أ. يوسف سالم» والطلاب والأرقام كلها أمثلة لديمو.</p>
        </div>
      </footer>
    </div>
  );
}
