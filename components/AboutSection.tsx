import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { GOLD } from "@/lib/site";
import { getDict, type Lang } from "@/lib/i18n";

const STACK = ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Supabase", "Stripe", "AI chat"];

/** Who builds the site and what every site promises, in plain terms. */
export default function AboutSection({ lang }: { lang: Lang }) {
  const t = getDict(lang).about;

  return (
    <section id="about" className="relative scroll-mt-20 py-28 md:py-36">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <p className="mb-12 flex items-center gap-2 text-sm font-semibold text-slate-500">
            <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: GOLD }} />
            {t.label}
          </p>
        </FadeIn>

        <FadeIn direction="up">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
            {t.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-3 max-w-[12rem] text-sm leading-snug text-slate-500">{s.label}</dt>
                <dd className="text-5xl font-bold tracking-tighter tabular-nums text-slate-900 md:text-7xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <hr className="my-16 border-slate-200 md:my-20" />

        <FadeIn direction="up">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">{t.name}</p>
              <p className="mt-1 text-sm text-slate-500">{t.role}</p>
            </div>
            <div>
              <h2 className="text-2xl font-medium leading-snug tracking-tight text-slate-900 md:text-4xl md:leading-[1.3]">
                {t.statement}
              </h2>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-600">{t.body}</p>
              <h3 className="mt-8 text-sm font-semibold text-slate-900">{t.builtWith}</h3>
              <ul dir="ltr" className={`mt-3 flex flex-wrap gap-2 ${lang === "ar" ? "justify-end" : ""}`}>
                {STACK.map((name) => (
                  <li key={name} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700">
                    {name}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${lang}#demos`}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {t.seeWork}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>
        </FadeIn>

        <hr className="my-16 border-slate-200 md:my-20" />

        <ul className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {t.promises.map((p) => (
            <li key={p.title} className="border-t border-slate-200 pt-6">
              <FadeIn direction="up">
                <h3 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">{p.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-slate-600">{p.body}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
