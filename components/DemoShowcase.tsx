"use client";

import Image from "next/image";
import { useState } from "react";
import type { Demo } from "@/lib/demos";
import type { Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/**
 * A browser window holding the demo's real screenshots, switched by tabs
 * (website, kitchen screen, dashboard...), with the phone view laid over its
 * corner.
 */
export function DemoShowcase({ demo, lang }: { demo: Demo; lang: Lang }) {
  const [active, setActive] = useState(0);
  const shot = demo.shots[active];
  const host = demo.external ? new URL(demo.href).host : `${new URL(SITE_URL).host}${demo.href}`;

  return (
    <div>
      <div role="tablist" aria-label={demo.name[lang]} className="mb-4 flex flex-wrap gap-2">
        {demo.shots.map((s, i) => (
          <button
            key={s.src}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              i === active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {s.label[lang]}
          </button>
        ))}
      </div>

      <div className="relative pb-10 pe-0 sm:pe-16">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_40px_80px_-40px_rgba(15,23,42,0.45)]">
          <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5" dir="ltr">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-slate-300" />
              <span className="size-2.5 rounded-full bg-slate-300" />
              <span className="size-2.5 rounded-full bg-slate-300" />
            </span>
            <span className="truncate rounded-md bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-slate-200">{host}</span>
          </div>
          <div className="relative aspect-[16/10] bg-slate-100" role="tabpanel">
            {demo.shots.map((s, i) => (
              <Image
                key={s.src}
                src={s.src}
                alt={i === active ? s.alt[lang] : ""}
                aria-hidden={i !== active}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={`object-cover object-top transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>

        <div className="absolute -bottom-2 end-0 hidden w-[23%] min-w-[110px] max-w-[170px] overflow-hidden rounded-[1.6rem] border-[5px] border-slate-900 bg-slate-900 shadow-2xl sm:block">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[1.2rem]">
            <Image src={demo.phone.src} alt={demo.phone.alt[lang]} fill sizes="170px" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {shot.label[lang]}
      </p>
    </div>
  );
}
