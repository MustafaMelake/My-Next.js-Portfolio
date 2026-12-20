import Link from "next/link";
import { whatsappWith } from "@/lib/site";

const TEXT = {
  ar: {
    tag: "ديمو",
    note: "ده موقع تجريبي باسم وهمي، من تصميم مصطفى مليك.",
    hello: (name: string) => `أهلًا مصطفى، شفت ديمو ${name} وعايز موقع زيه.`,
    cta: "عايز موقع زيه؟ كلّمني",
    more: "باقي المواقع",
    home: "/ar#demos",
  },
  en: {
    tag: "Demo",
    note: "A sample site with a made-up brand, designed and built by Mustafa Melake.",
    hello: (name: string) => `Hi Mustafa, I saw the ${name} demo and I'd like a site like it.`,
    cta: "Want a site like this? Message me",
    more: "More demos",
    home: "/en#demos",
  },
};

/**
 * Thin strip on top of every demo: says plainly that this is a demo with a
 * made-up brand, and turns the visitor into a lead. Arabic unless the demo
 * itself is in English.
 */
export function DemoBar({ name, lang = "ar" }: { name: string; lang?: "ar" | "en" }) {
  const t = TEXT[lang];
  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="relative z-50 bg-neutral-950 text-neutral-100">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 text-[13px]">
        <p>
          <span className="me-2 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-bold">{t.tag}</span>
          {t.note}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={whatsappWith(t.hello(name))}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-emerald-300 underline-offset-4 hover:underline"
          >
            {t.cta}
          </a>
          <Link href={t.home} className="text-neutral-400 underline-offset-4 hover:text-white hover:underline">
            {t.more}
          </Link>
        </div>
      </div>
    </div>
  );
}
