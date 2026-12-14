import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { DEMOS } from "@/lib/demos";
import { getDict, type Lang } from "@/lib/i18n";
import { whatsappWith } from "@/lib/site";

/**
 * The main sales section: ready-made websites, one per kind of business, each
 * a working demo the visitor can open and order from.
 */
export default function DemosSection({ lang }: { lang: Lang }) {
  const t = getDict(lang).demos;

  return (
    <section id="demos" className="scroll-mt-20 border-t border-slate-200 bg-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <div className="mb-16 max-w-2xl md:mb-24">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{t.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{t.intro}</p>
          </div>
        </FadeIn>

        <div className="space-y-24 md:space-y-32">
          {DEMOS.map((demo, i) => {
            const d = demo.text[lang];
            const name = demo.name[lang];
            return (
              <FadeIn key={demo.slug} direction="up">
                <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <Link
                    href={demo.href}
                    className={`group relative block overflow-hidden rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 ${
                      i % 2 ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-900">
                      <Image
                        src={demo.cover}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white">
                        <p className="text-3xl font-bold md:text-4xl">{name}</p>
                        <span
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-slate-900 transition-transform group-hover:-translate-y-1"
                          style={{ backgroundColor: demo.accent }}
                          aria-hidden
                        >
                          <ArrowUpRight size={20} className="rtl:-scale-x-100" />
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div>
                    <p className="text-sm font-semibold text-slate-500">{d.kind}</p>
                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{d.title}</h3>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">{d.pitch}</p>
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
                      <Link
                        href={demo.href}
                        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        {t.tryIt}
                        <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
                      </Link>
                      <a
                        href={whatsappWith(t.askMessage(name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        <MessageCircle size={16} aria-hidden />
                        {t.ask}
                      </a>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
