import { FadeIn } from "./FadeIn";
import { getDict, type Lang } from "@/lib/i18n";

/** The four steps from first message to a live site (a real sequence, so numbered). */
export default function ProcessSection({ lang }: { lang: Lang }) {
  const t = getDict(lang).process;
  return (
    <section id="process" className="scroll-mt-20 bg-slate-950 py-24 text-white md:py-32">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">{t.title}</h2>
        </FadeIn>
        <ol className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.steps.map((step, i) => (
            <li key={step.title} className="border-t border-white/20 pt-6">
              <FadeIn direction="up" delay={i * 0.08}>
                <span className="font-mono text-sm text-white/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{step.body}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
