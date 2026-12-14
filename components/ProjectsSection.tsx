import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "./FadeIn";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { DemoBadge } from "./DemoBadge";
import type { Project } from "@/lib/projects";
import { bookingHref, HAS_BOOKING } from "@/lib/site";

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Work you can try right now
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Every project here is live. Open it on your phone, place a test order, and
              see how it would feel for your customers.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} direction="up" delay={(index % 2) * 0.1}>
              <article>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  <div className="rounded-[2rem] p-3 ring-1 ring-slate-200 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-slate-300/50 md:p-4">
                    <ProjectThumbnail
                      src={project.gallery[0]?.src}
                      alt={`${project.title} screenshot`}
                      title={project.title}
                      slug={project.slug}
                      priority={index < 2}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="aspect-[4/3] rounded-[1.4rem]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-6 px-1">
                    <div className="mb-2 flex items-center gap-2">
                      <p className="text-sm text-slate-500">{project.category}</p>
                      {project.demo ? <DemoBadge /> : null}
                    </div>
                    <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 transition-colors group-hover:text-primary md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
                      {project.tagline}
                    </p>
                  </div>
                </Link>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-sm font-semibold">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
                  >
                    How it works
                  </Link>
                  {project.liveLink ? (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                    >
                      {project.demo ? "Try the demo" : "Open the live site"}
                      <ArrowUpRight size={15} aria-hidden />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn direction="up">
          <div className="mt-24 flex flex-col items-center gap-5 rounded-[2rem] bg-slate-900 px-6 py-14 text-center text-white">
            <p className="max-w-xl text-2xl font-bold tracking-tight md:text-3xl">
              Want one like this for your business?
            </p>
            <p className="max-w-md text-slate-300">
              Tell me what you sell and how orders reach you today. I&apos;ll reply with
              what I&apos;d build and what it costs.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-2 rounded-full px-8">
              <Link
                href={bookingHref("#contact")}
                {...(HAS_BOOKING ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {HAS_BOOKING ? "Book a call" : "Tell me about your business"}
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
