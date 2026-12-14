import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectById, type AdminProject } from "@/lib/project-store";
import { pairsToText } from "@/lib/admin/project-form";
import { ProjectForm } from "../ProjectForm";
import { DeleteProject } from "./DeleteProject";
import { DbError } from "../../DbError";

type Props = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: Props) {
  const { id } = await params;
  if (!isValidObjectId(id)) notFound();

  let project: AdminProject | null;
  try {
    project = await getProjectById(id);
  } catch {
    return <DbError />;
  }
  if (!project) notFound();

  return (
    <>
      <Link href="/admin" className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900">
        <ArrowLeft size={14} aria-hidden />
        All projects
      </Link>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Edit {project.title}</h1>
        {project.visible ? (
          <Link
            href={`/en/projects/${project.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900"
          >
            <ExternalLink size={14} aria-hidden />
            Open project page
          </Link>
        ) : null}
      </div>

      <ProjectForm
        id={project.id}
        defaults={{
          title: project.title,
          slug: project.slug,
          category: project.category,
          role: project.role,
          type: project.type,
          demo: Boolean(project.demo),
          visible: project.visible,
          tagline: project.tagline,
          overview: project.overview,
          businessProblem: project.businessProblem ?? "",
          liveLink: project.liveLink,
          liveLabel: project.liveLabel,
          codeLink: project.codeLink,
          tech: project.tech.join(", "),
          gallery: pairsToText(project.gallery, "src", "caption"),
          protects: pairsToText(project.protects, "title", "body"),
          metrics: pairsToText(project.metrics?.filter((m) => m.value.trim()), "value", "label"),
          sections: pairsToText(project.sections, "heading", "body"),
          testimonialQuote: project.testimonial?.quote ?? "",
          testimonialName: project.testimonial?.name ?? "",
          testimonialRole: project.testimonial?.role ?? "",
          testimonialCompany: project.testimonial?.company ?? "",
        }}
      />

      <DeleteProject id={project.id} title={project.title} />
    </>
  );
}
