import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { DemoShowcase } from "./DemoShowcase";
import { DEMO_LOGIN, DEMOS, type Demo } from "@/lib/demos";
import { getDict, type Lang } from "@/lib/i18n";
import { whatsappWith } from "@/lib/site";

const btn =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const LOGIN_TEXT: Record<Lang, { open: string; with: string }> = {
  en: { open: "Open the dashboard", with: "sign in with" },
  ar: { open: "افتح لوحة التحكم", with: "وادخل بـ" },
};

function OpenDemo({ demo, label, newTab }: { demo: Demo; label: string; newTab: string }) {
  const inner = (
    <>
      {label}
      <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
    </>
  );
  const cls = `${btn} bg-slate-900 text-white transition-opacity hover:opacity-90`;
  return demo.external ? (
    <a href={demo.href} target="_blank" rel="noopener" className={cls}>
      {inner}
      <span className="sr-only">{newTab}</span>
    </a>
  ) : (
    <Link href={demo.href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * The main sales section: complete demo systems, one per kind of business,
 * each shown with its real screenshots (site, dashboard, phone) and a link to
 * the live demo the visitor can order from.
 */
export default function DemosSection({ lang }: { lang: Lang }) {
  const t = getDict(lang).demos;

  return (
    <section id="demos" className="scroll-mt-20 border-t border-slate-200 bg-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <div className="mb-16 max-w-3xl md:mb-24">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">{t.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 md:text-xl">{t.intro}</p>
          </div>
        </FadeIn>

        <div className="space-y-28 md:space-y-40">
          {DEMOS.map((demo) => {
            const d = demo.text[lang];
            const name = demo.name[lang];
            return (
              <article key={demo.slug} className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
                <DemoShowcase demo={demo} lang={lang} />

                <div className="lg:pt-14">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-500">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: demo.accent }} aria-hidden />
                    {d.kind}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                    <span dir="ltr" className="inline-block">
                      {name}
                    </span>
                  </h3>
                  <p className="mt-1 text-xl font-semibold text-slate-700">{d.title}</p>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{d.pitch}</p>
                  <p className="mt-8 text-sm font-semibold text-slate-900">{t.included}</p>
                  <ul className="mt-3 space-y-2.5">
                    {d.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-slate-700">
                        <Check size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <OpenDemo demo={demo} label={t.tryIt} newTab={t.newTab} />
                    <a
                      href={whatsappWith(t.askMessage(name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btn} border border-slate-300 text-slate-900 transition-colors hover:border-slate-900`}
                    >
                      <MessageCircle size={16} aria-hidden />
                      {t.ask}
                    </a>
                  </div>
                  <p className="mt-5 text-sm text-slate-600">
                    <a
                      href={demo.dashboard}
                      {...(demo.external ? { target: "_blank", rel: "noopener" } : {})}
                      className="font-semibold text-slate-900 underline underline-offset-4 hover:text-primary"
                    >
                      {LOGIN_TEXT[lang].open}
                    </a>{" "}
                    {LOGIN_TEXT[lang].with}{" "}
                    <span dir="ltr" className="font-mono text-slate-900">
                      {DEMO_LOGIN.email} / {DEMO_LOGIN.password}
                    </span>
                  </p>
                  <p className="mt-4 text-xs text-slate-400">{t.demoNote}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
