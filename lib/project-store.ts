import { unstable_cache } from "next/cache";
import { db } from "@/lib/prisma";
import { Prisma, type Project as ProjectRow } from "@/lib/generated/prisma/client";
import {
  RETIRED_SLUGS,
  SEED_PROJECTS,
  SEED_REVISION,
  localizeProject,
  type Project,
} from "@/lib/projects";
import type { Lang } from "@/lib/i18n";

/** Cache tag for everything the public site reads about projects. */
export const PROJECTS_TAG = "projects";

/** A project as stored: the public content plus dashboard-only fields. */
export type ProjectDoc = Project & {
  /** Hidden projects stay in the dashboard but never reach the public site. */
  visible: boolean;
  /** Ascending sort position on the homepage. */
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
};

/** A project as the dashboard sees it (with its database id). */
export type AdminProject = ProjectDoc & { id: string };

const ORDER: Prisma.ProjectOrderByWithRelationInput[] = [{ order: "asc" }, { createdAt: "asc" }];

/** Turn a database row into the plain project shape the pages use. */
function toProject(row: ProjectRow): AdminProject {
  const testimonial = row.testimonial as Project["testimonial"] | null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    role: row.role,
    type: row.type,
    demo: row.demo,
    tagline: row.tagline,
    gallery: row.gallery as Project["gallery"],
    overview: row.overview,
    businessProblem: row.businessProblem || undefined,
    metrics: row.metrics as Project["metrics"],
    protects: row.protects as Project["protects"],
    testimonial: testimonial?.quote ? testimonial : undefined,
    sections: row.sections as Project["sections"],
    tech: row.tech,
    liveLink: row.liveLink,
    liveLabel: row.liveLabel,
    codeLink: row.codeLink,
    ar: (row.ar as Project["ar"] | null) ?? undefined,
    visible: row.visible,
    order: row.order,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

/** The columns to write for a project's content (no id, visibility or order). */
export function projectData(p: Project) {
  return {
    slug: p.slug,
    title: p.title,
    category: p.category ?? "",
    role: p.role ?? "",
    type: p.type ?? "",
    demo: p.demo ?? false,
    tagline: p.tagline ?? "",
    gallery: (p.gallery ?? []) as Prisma.InputJsonValue,
    overview: p.overview ?? "",
    businessProblem: p.businessProblem ?? "",
    metrics: (p.metrics ?? []) as Prisma.InputJsonValue,
    protects: (p.protects ?? []) as Prisma.InputJsonValue,
    sections: (p.sections ?? []) as Prisma.InputJsonValue,
    tech: p.tech ?? [],
    liveLink: p.liveLink ?? "",
    liveLabel: p.liveLabel ?? "",
    codeLink: p.codeLink ?? "",
  };
}

/** Optional JSON column value: SQL NULL when absent. */
export const jsonOrNull = (v: unknown) =>
  v === undefined || v === null ? Prisma.DbNull : (v as Prisma.InputJsonValue);

/** Drop the dashboard-only fields before a project reaches the public site. */
function toPublic(p: AdminProject): Project {
  const { id, visible, order, createdAt, updatedAt, ...project } = p;
  void [id, visible, order, createdAt, updatedAt];
  return project;
}

/**
 * Fill an empty table with the built-in projects, once. When the built-in
 * copy changes (SEED_REVISION), rewrite those projects once by slug, keeping
 * their visibility, and hide the retired ones. Safe to call on every read: it
 * only writes when something is out of date.
 */
export async function seedIfEmpty(): Promise<void> {
  const prisma = db();
  const applied = (await prisma.siteMeta.findUnique({ where: { key: "seed" } }))?.value ?? 0;
  if (applied >= SEED_REVISION) return;

  await prisma.$transaction([
    prisma.project.updateMany({ where: { slug: { in: RETIRED_SLUGS } }, data: { visible: false } }),
    ...SEED_PROJECTS.map((p, i) => {
      const data = { ...projectData(p), testimonial: jsonOrNull(p.testimonial), ar: jsonOrNull(p.ar), order: i };
      return prisma.project.upsert({ where: { slug: p.slug }, update: data, create: { ...data, visible: true } });
    }),
    prisma.siteMeta.upsert({ where: { key: "seed" }, update: { value: SEED_REVISION }, create: { key: "seed", value: SEED_REVISION } }),
  ]);
}

/** Every project, hidden ones included, in homepage order. Dashboard only. */
export async function getAllProjects(): Promise<AdminProject[]> {
  await seedIfEmpty();
  const rows = await db().project.findMany({ orderBy: ORDER });
  return rows.map(toProject);
}

export async function getProjectById(id: string): Promise<AdminProject | null> {
  const row = await db().project.findUnique({ where: { id } });
  return row ? toProject(row) : null;
}

/**
 * Visible projects for the public site. Cached and tagged so the dashboard can
 * refresh it the moment something changes. getPublicProjects falls back to the
 * built-in list if the database can't be reached, so the homepage never shows
 * an empty grid.
 */
const getCachedPublicProjects = unstable_cache(
  async (): Promise<Project[]> => {
    await seedIfEmpty();
    const rows = await db().project.findMany({ where: { visible: true }, orderBy: ORDER });
    return rows.map((r) => toPublic(toProject(r)));
  },
  ["public-projects-v3"],
  { tags: [PROJECTS_TAG], revalidate: 3600 }
);

export async function getPublicProjects(lang: Lang = "en"): Promise<Project[]> {
  let projects: Project[];
  try {
    projects = await getCachedPublicProjects();
  } catch (error) {
    // Not cached: the next request tries the database again.
    console.error("Projects: database unavailable, using built-in list.", error);
    projects = SEED_PROJECTS;
  }
  return projects.map((p) => localizeProject(p, lang));
}

export async function getPublicProject(
  slug: string,
  lang: Lang = "en"
): Promise<Project | undefined> {
  const projects = await getPublicProjects(lang);
  return projects.find((p) => p.slug === slug);
}
