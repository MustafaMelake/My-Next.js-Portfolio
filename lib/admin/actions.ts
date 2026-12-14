"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { db } from "@/lib/prisma";
import { PROJECTS_TAG, jsonOrNull, projectData } from "@/lib/project-store";
import { requireAdmin } from "@/lib/auth/guard";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  adminConfigured,
  createSessionToken,
  passwordMatches,
} from "@/lib/auth/session";
import {
  formToProject,
  projectFormSchema,
  readProjectForm,
} from "@/lib/admin/project-form";

export type FormState =
  | {
      error?: string;
      fieldErrors?: Record<string, string[]>;
      /** What was submitted, so the form can show it again after an error. */
      values?: Record<string, unknown>;
    }
  | undefined;

/* -------------------------------------------------------------------------- */
/* Session                                                                    */
/* -------------------------------------------------------------------------- */

// Per-instance brute-force brake: 8 wrong tries per IP per 15 minutes.
const LOGIN_WINDOW_MS = 15 * 60_000;
const LOGIN_MAX_FAILS = 8;
const loginFails = new Map<string, { count: number; resetAt: number }>();

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  if (!adminConfigured()) {
    return { error: "The dashboard is off: set ADMIN_PASSWORD in the environment first." };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const now = Date.now();
  const entry = loginFails.get(ip);
  if (entry && now < entry.resetAt && entry.count >= LOGIN_MAX_FAILS) {
    return { error: "Too many wrong passwords. Try again in 15 minutes." };
  }

  const password = String(form.get("password") ?? "");
  if (!(await passwordMatches(password))) {
    const fresh = !entry || now > entry.resetAt;
    loginFails.set(ip, {
      count: fresh ? 1 : entry.count + 1,
      resetAt: fresh ? now + LOGIN_WINDOW_MS : entry.resetAt,
    });
    return { error: "Wrong password." };
  }

  loginFails.delete(ip);
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_MAX_AGE,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, "", { path: "/admin", maxAge: 0 });
  redirect("/admin/login");
}

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

/** Refresh every public page that shows projects. */
function refreshPublicSite() {
  updateTag(PROJECTS_TAG);
  revalidatePath("/[lang]", "layout");
}

/** Create (no id) or update (id) a project from the editor form. */
export async function saveProject(
  id: string | null,
  _prev: FormState,
  form: FormData
): Promise<FormState> {
  await requireAdmin();

  const values = readProjectForm(form);
  const parsed = projectFormSchema.safeParse(values);
  if (!parsed.success) {
    return {
      error: "Some fields need fixing.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      values,
    };
  }
  const result = formToProject(parsed.data);
  if (result.error !== undefined) return { error: result.error, values };
  const project = result.project;

  const prisma = db();
  const clash = await prisma.project.findUnique({ where: { slug: project.slug }, select: { id: true } });
  if (clash && clash.id !== id) {
    return { fieldErrors: { slug: ["Another project already uses this URL name."] }, values };
  }

  const data = { ...projectData(project), testimonial: jsonOrNull(project.testimonial) };

  if (id) {
    const updated = await prisma.project.updateMany({ where: { id }, data });
    if (updated.count === 0) return { error: "This project no longer exists.", values };
  } else {
    const last = await prisma.project.findFirst({ orderBy: { order: "desc" }, select: { order: true } });
    await prisma.project.create({ data: { ...data, order: (last?.order ?? -1) + 1 } });
  }

  refreshPublicSite();
  redirect("/admin?saved=1");
}

export async function toggleProjectVisible(id: string): Promise<void> {
  await requireAdmin();
  const prisma = db();
  const row = await prisma.project.findUnique({ where: { id }, select: { visible: true } });
  if (!row) return;
  await prisma.project.update({ where: { id }, data: { visible: !row.visible } });
  refreshPublicSite();
  revalidatePath("/admin");
}

/** Swap a project with its neighbour above (-1) or below (+1). */
export async function moveProject(id: string, direction: -1 | 1): Promise<void> {
  await requireAdmin();
  const prisma = db();
  const all = await prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }], select: { id: true } });
  const index = all.findIndex((p) => p.id === id);
  const target = index + direction;
  if (index === -1 || target < 0 || target >= all.length) return;

  // Rewrite positions as 0..n-1 so gaps or duplicate orders never stick around.
  [all[index], all[target]] = [all[target], all[index]];
  await prisma.$transaction(all.map((p, order) => prisma.project.update({ where: { id: p.id }, data: { order } })));
  refreshPublicSite();
  revalidatePath("/admin");
}

export async function deleteProject(id: string): Promise<void> {
  await requireAdmin();
  await db().project.deleteMany({ where: { id } });
  refreshPublicSite();
  redirect("/admin?deleted=1");
}

/* -------------------------------------------------------------------------- */
/* Messages                                                                   */
/* -------------------------------------------------------------------------- */

export async function toggleMessageRead(id: string): Promise<void> {
  await requireAdmin();
  const prisma = db();
  const row = await prisma.message.findUnique({ where: { id }, select: { read: true } });
  if (!row) return;
  await prisma.message.update({ where: { id }, data: { read: !row.read } });
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string): Promise<void> {
  await requireAdmin();
  await db().message.deleteMany({ where: { id } });
  revalidatePath("/admin", "layout");
}
