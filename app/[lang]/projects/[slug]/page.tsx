import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";
import { MetricsStrip } from "@/components/MetricsStrip";
import { WhatThisProtects } from "@/components/WhatThisProtects";
import { Testimonial } from "@/components/Testimonial";
import { BookingCta } from "@/components/BookingCta";
import { DemoBadge } from "@/components/DemoBadge";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { JsonLd } from "@/components/JsonLd";
import { cn } from "@/lib/utils";
import { SITE_URL, SITE_NAME, ogImageUrl } from "@/lib/site";
import { FRONTEND_STACK } from "@/lib/projects";
import { getPublicProject, getPublicProjects } from "@/lib/project-store";
import { LANGS, getDict, isLang, type Lang } from "@/lib/i18n";

type Params = { params: Promise<{ slug: string; lang: string }> };

export async function generateStaticParams() {
  const projects = await getPublicProjects();
  return LANGS.flatMap((lang) => projects.map((project) => ({ lang, slug: project.slug })));
}

async function resolve(params: Params["params"]) {
  const { slug, lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "en";
  return { lang, project: await getPublicProject(slug, lang) };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, project } = await resolve(params);
  if (!project) return { title: getDict(lang).project.notFound };

  const url = `/${lang}/projects/${project.slug}`;
  const ogImage = ogImageUrl({
    title: project.title,
    category: project.category,
    demo: project.demo,
  });

  return {
    title: project.title,
    description: project.tagline,
    alternates: {
      canonical: url,
      languages: { en: `/en/projects/${project.slug}`, ar: `/ar/projects/${project.slug}` },
    },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.tagline,
      images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
      images: [ogImage],
    },
  };
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 py-3">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-end text-sm font-medium text-slate-800">{value}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { lang, project } = await resolve(params);
  if (!project) notFound();
  const t = getDict(lang);
  const p = t.project;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.tagline,
    url: `${SITE_URL}/${lang}/projects/${project.slug}`,
    inLanguage: lang,
    genre: project.category,
    keywords: project.tech.join(", "),
    image: project.gallery[0]
      ? new URL(project.gallery[0].src, SITE_URL).toString()
      : undefined,
    author: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <main className="min-h-screen pt-28 pb-24">
      <JsonLd data={jsonLd} />
      <div className="container mx-auto px-6">
        {/* Back */}
        <Button
          asChild
          variant="outline"
          className="mb-12 gap-2 rounded-full border-slate-200"
        >
          <Link href={`/${lang}#work`}>
            <ArrowLeft size={16} className="rtl:-scale-x-100" />
            {p.back}
          </Link>
        </Button>

        {/* Title */}
        <FadeIn direction="up">
          <div className="mx-auto mb-14 max-w-4xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <p className="text-sm font-semibold text-primary">{project.category}</p>
              {project.demo ? <DemoBadge label={t.demoBadge} /> : null}
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              {project.title}
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-500 md:text-xl">
              {project.tagline}
            </p>
          </div>
        </FadeIn>

        {/* Preview gallery */}
        <FadeIn direction="up" delay={0.1}>
          <div className="mb-16">
            <ScreenshotGallery
              screenshots={project.gallery}
              title={project.title}
            />
          </div>
        </FadeIn>

        {/* Body — sticky meta sidebar + one editorial reading stream */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[300px_1fr] lg:gap-16">
          {/* Sidebar */}
          <aside className="h-fit space-y-8 lg:sticky lg:top-28">
            <dl>
              <MetaRow label={p.category} value={project.category} />
              <MetaRow label={p.role} value={project.role} />
              <MetaRow label={p.type} value={project.type} />
            </dl>

            <div className="flex flex-col gap-3">
              {project.liveLink ? (
                <Button asChild className="w-full gap-2 rounded-full">
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    {project.demo ? p.tryDemo : p.visitLive}
                  </Link>
                </Button>
              ) : null}
              {project.codeLink ? (
                <Button
                  asChild
                  variant="outline"
                  className="w-full gap-2 rounded-full border-slate-300"
                >
                  <Link
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    {p.source}
                  </Link>
                </Button>
              ) : null}
            </div>
          </aside>

          {/* Content — single vertical stream: business first, then depth */}
          <FadeIn direction="up" delay={0.1}>
            <div className="max-w-2xl space-y-12">
              {/* The business problem */}
              {project.businessProblem ? (
                <section aria-labelledby="problem-heading">
                  <p className="mb-3 text-sm font-semibold text-primary">{p.problemEyebrow}</p>
                  <h2
                    id="problem-heading"
                    className="mb-3 text-2xl font-bold tracking-tight text-slate-900"
                  >
                    {p.problemTitle}
                  </h2>
                  <p className="leading-relaxed text-slate-600">
                    {project.businessProblem}
                  </p>
                </section>
              ) : null}

              {/* Outcomes (renders only when a metric value is filled) */}
              <MetricsStrip
                metrics={project.metrics}
                demo={project.demo}
                eyebrowText={p.outcomesEyebrow}
                headingText={p.outcomesTitle}
              />

              {/* What this protects (editorial text blocks) */}
              <WhatThisProtects
                items={project.protects}
                demo={project.demo}
                eyebrowText={p.protectsEyebrow}
                headingText={p.protectsTitle}
              />

              {/* Under the hood */}
              <section>
                <p className="mb-3 text-sm font-semibold text-primary">{p.under}</p>
                <p className="mb-8 leading-relaxed text-slate-600">
                  {project.overview}
                </p>
                <div className="space-y-8">
                  {project.sections.map((section) => (
                    <div key={section.heading}>
                      <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900">
                        {section.heading}
                      </h2>
                      <p className="leading-relaxed text-slate-600">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Built With */}
              <section>
                <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900">
                  {p.builtWith}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider",
                        FRONTEND_STACK.has(t)
                          ? "border-primary/20 bg-primary/10 text-primary shadow-sm shadow-primary/10"
                          : "border-slate-200 bg-slate-50 text-slate-500"
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              {/* Testimonial (renders only when present) */}
              <Testimonial data={project.testimonial} />
            </div>
          </FadeIn>
        </div>

        {/* Mid-page conversion CTA */}
        <FadeIn direction="up">
          <BookingCta lang={lang} />
        </FadeIn>
      </div>
    </main>
  );
}
