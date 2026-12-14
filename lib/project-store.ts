import { unstable_cache } from "next/cache";
import { connectToDatabase } from "@/lib/mongodb";
import ProjectModel, { type ProjectDoc } from "@/lib/models/Project";
import mongoose from "mongoose";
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

/** A project as the dashboard sees it (with its database id). */
export type AdminProject = ProjectDoc & { id: string };

type LeanProject = ProjectDoc & { _id: unknown; __v?: number };

/** Strip Mongo internals so the result is a plain, serialisable object. */
function toProject(doc: LeanProject): AdminProject {
  const { _id, __v, createdAt, updatedAt, ...rest } = doc;
  void __v;
  return {
    ...rest,
    id: String(_id),
    businessProblem: rest.businessProblem || undefined,
    testimonial: rest.testimonial?.quote ? rest.testimonial : undefined,
    createdAt: createdAt ? new Date(createdAt) : undefined,
    updatedAt: updatedAt ? new Date(updatedAt) : undefined,
  };
}

/** Drop the dashboard-only fields before a project reaches the public site. */
function toPublic(p: AdminProject): Project {
  const { id, visible, order, createdAt, updatedAt, ...project } = p;
  void [id, visible, order, createdAt, updatedAt];
  return project;
}

/**
 * Fill an empty collection with the built-in projects, once. When the
 * built-in copy changes (SEED_REVISION), rewrite those projects once by slug,
 * keeping their visibility, and hide the retired ones. Safe to call on every
 * read: it only writes when something is out of date.
 */
export async function seedIfEmpty(): Promise<void> {
  await connectToDatabase();
  const meta = mongoose.connection.collection<{ _id: string; revision: number }>("site_meta");
  const count = await ProjectModel.estimatedDocumentCount();
  if (count === 0) {
    await ProjectModel.insertMany(
      SEED_PROJECTS.map((p, i) => ({ ...p, visible: true, order: i }))
    );
    await meta.updateOne({ _id: "seed" }, { $set: { revision: SEED_REVISION } }, { upsert: true });
    return;
  }

  const applied = (await meta.findOne({ _id: "seed" }))?.revision ?? 1;
  if (applied >= SEED_REVISION) return;

  await ProjectModel.updateMany({ slug: { $in: RETIRED_SLUGS } }, { $set: { visible: false } });
  await Promise.all(
    SEED_PROJECTS.map((p, i) =>
      ProjectModel.updateOne(
        { slug: p.slug },
        { $set: { ...p, order: i }, $setOnInsert: { visible: true } },
        { upsert: true }
      )
    )
  );
  await meta.updateOne({ _id: "seed" }, { $set: { revision: SEED_REVISION } }, { upsert: true });
}

/** Every project, hidden ones included, in homepage order. Dashboard only. */
export async function getAllProjects(): Promise<AdminProject[]> {
  await seedIfEmpty();
  const docs = await ProjectModel.find()
    .sort({ order: 1, createdAt: 1 })
    .lean<LeanProject[]>();
  return docs.map(toProject);
}

export async function getProjectById(id: string): Promise<AdminProject | null> {
  await connectToDatabase();
  const doc = await ProjectModel.findById(id).lean<LeanProject>();
  return doc ? toProject(doc) : null;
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
    const docs = await ProjectModel.find({ visible: true })
      .sort({ order: 1, createdAt: 1 })
      .lean<LeanProject[]>();
    return docs.map((d) => toPublic(toProject(d)));
  },
  ["public-projects-v2"],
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
