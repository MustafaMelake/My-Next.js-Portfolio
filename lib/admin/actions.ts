"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";
import Message from "@/lib/models/Message";
import { PROJECTS_TAG } from "@/lib/project-store";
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

  await connectToDatabase();

  const clash = await ProjectModel.findOne({ slug: project.slug }).select("_id").lean();
  if (clash && String(clash._id) !== id) {
    return { fieldErrors: { slug: ["Another project already uses this URL name."] }, values };
  }

  // Store emptied optional text as "", and remove an emptied testimonial.
  const { testimonial, ...fields } = project;
  const stored = { ...fields, businessProblem: fields.businessProblem ?? "" };

  if (id) {
    if (!isValidObjectId(id)) return { error: "This project no longer exists." };
    const updated = await ProjectModel.findByIdAndUpdate(
      id,
      testimonial
        ? { $set: { ...stored, testimonial } }
        : { $set: stored, $unset: { testimonial: 1 } },
      { runValidators: true }
    );
    if (!updated) return { error: "This project no longer exists.", values };
  } else {
    const last = await ProjectModel.findOne().sort({ order: -1 }).select("order").lean();
    await ProjectModel.create({
      ...stored,
      ...(testimonial ? { testimonial } : {}),
      order: (last?.order ?? -1) + 1,
    });
  }

  refreshPublicSite();
  redirect("/admin?saved=1");
}

export async function toggleProjectVisible(id: string): Promise<void> {
  await requireAdmin();
  if (!isValidObjectId(id)) return;
  await connectToDatabase();
  const doc = await ProjectModel.findById(id).select("visible");
  if (!doc) return;
  doc.visible = !doc.visible;
  await doc.save();
  refreshPublicSite();
  revalidatePath("/admin");
}

/** Swap a project with its neighbour above (-1) or below (+1). */
export async function moveProject(id: string, direction: -1 | 1): Promise<void> {
  await requireAdmin();
  if (!isValidObjectId(id)) return;
  await connectToDatabase();

  const all = await ProjectModel.find().sort({ order: 1, createdAt: 1 }).select("_id").lean();
  const index = all.findIndex((p) => String(p._id) === id);
  const target = index + direction;
  if (index === -1 || target < 0 || target >= all.length) return;

  // Rewrite positions as 0..n-1 so gaps or duplicate orders never stick around.
  [all[index], all[target]] = [all[target], all[index]];
  await ProjectModel.bulkWrite(
    all.map((p, order) => ({
      updateOne: { filter: { _id: p._id }, update: { $set: { order } } },
    }))
  );
  refreshPublicSite();
  revalidatePath("/admin");
}

export async function deleteProject(id: string): Promise<void> {
  await requireAdmin();
  if (!isValidObjectId(id)) return;
  await connectToDatabase();
  await ProjectModel.findByIdAndDelete(id);
  refreshPublicSite();
  redirect("/admin?deleted=1");
}

/* -------------------------------------------------------------------------- */
/* Messages                                                                   */
/* -------------------------------------------------------------------------- */

export async function toggleMessageRead(id: string): Promise<void> {
  await requireAdmin();
  if (!isValidObjectId(id)) return;
  await connectToDatabase();
  const doc = await Message.findById(id).select("read");
  if (!doc) return;
  doc.read = !doc.read;
  await doc.save();
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string): Promise<void> {
  await requireAdmin();
  if (!isValidObjectId(id)) return;
  await connectToDatabase();
  await Message.findByIdAndDelete(id);
  revalidatePath("/admin", "layout");
}
