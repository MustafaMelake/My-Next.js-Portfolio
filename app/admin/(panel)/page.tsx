import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus } from "lucide-react";
import { getAllProjects, type AdminProject } from "@/lib/project-store";
import { moveProject, toggleProjectVisible } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { DbError } from "./DbError";

type Props = { searchParams: Promise<{ saved?: string; deleted?: string }> };

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

function Row({ project, first, last }: { project: AdminProject; first: boolean; last: boolean }) {
  const thumb = project.gallery[0]?.src;
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 pr-4">
      <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:block">
        {thumb ? (
          <Image src={thumb} alt="" fill sizes="96px" unoptimized={!thumb.startsWith("/")} className="object-cover object-top" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate font-semibold">{project.title}</h2>
          {project.visible ? (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800">
              On the site
            </span>
          ) : (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              Hidden
            </span>
          )}
          {project.demo ? (
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
              Demo
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 truncate text-sm text-slate-500">
          {project.category || "No category"}
          {project.liveLabel ? ` · ${project.liveLabel}` : ""}
        </p>
      </div>

      <div className="flex shrink-0 items-center">
        <form action={moveProject.bind(null, project.id, -1)}>
          <button type="submit" disabled={first} className={iconButton} aria-label={`Move ${project.title} up`}>
            <ArrowUp size={16} />
          </button>
        </form>
        <form action={moveProject.bind(null, project.id, 1)}>
          <button type="submit" disabled={last} className={iconButton} aria-label={`Move ${project.title} down`}>
            <ArrowDown size={16} />
          </button>
        </form>
        <form action={toggleProjectVisible.bind(null, project.id)}>
          <button
            type="submit"
            className={iconButton}
            aria-label={project.visible ? `Hide ${project.title} from the site` : `Show ${project.title} on the site`}
            title={project.visible ? "Hide from the site" : "Show on the site"}
          >
            {project.visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </form>
        <Link href={`/admin/projects/${project.id}`} className={iconButton} aria-label={`Edit ${project.title}`} title="Edit">
          <Pencil size={16} />
        </Link>
      </div>
    </li>
  );
}

export default async function ProjectsPage({ searchParams }: Props) {
  const { saved, deleted } = await searchParams;

  let projects: AdminProject[];
  try {
    projects = await getAllProjects();
  } catch {
    return <DbError />;
  }

  const shown = projects.filter((p) => p.visible).length;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="mt-1 text-sm text-slate-600">
            {shown} of {projects.length} on your site, in this order. Changes go live right away.
          </p>
        </div>
        <Button asChild className="gap-2 rounded-full px-5">
          <Link href="/admin/projects/new">
            <Plus size={16} />
            Add project
          </Link>
        </Button>
      </div>

      {saved || deleted ? (
        <p role="status" className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {saved ? "Project saved. Your site is updated." : "Project deleted."}
        </p>
      ) : null}

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <p className="font-medium">No projects yet</p>
          <p className="mt-1 text-sm text-slate-600">Add your first project to show it on the site.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {projects.map((p, i) => (
            <Row key={p.id} project={p} first={i === 0} last={i === projects.length - 1} />
          ))}
        </ul>
      )}
    </>
  );
}
