import { z } from "zod";
import type { Project } from "@/lib/projects";

/**
 * The dashboard edits list fields (gallery, cards, metrics…) as plain text:
 * one item per line, two parts split by " | ". These helpers convert between
 * that text and the structured project shape.
 */

export function pairsToText<T extends Record<string, string>>(
  items: T[] | undefined,
  a: keyof T,
  b: keyof T
): string {
  return (items ?? []).map((it) => `${it[a] ?? ""} | ${it[b] ?? ""}`).join("\n");
}

function textToPairs<A extends string, B extends string>(
  text: string,
  a: A,
  b: B
): Array<Record<A | B, string>> {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const at = line.indexOf("|");
      const first = at === -1 ? line : line.slice(0, at);
      const second = at === -1 ? "" : line.slice(at + 1);
      return { [a]: first.trim(), [b]: second.trim() } as Record<A | B, string>;
    });
}

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\//.test(v), "Must start with http:// or https://");

const imagePath = z
  .string()
  .refine(
    (v) => v.startsWith("/") || /^https:\/\//.test(v),
    "Images must be a site path like /images/x.png or an https:// link"
  );

export const projectFormSchema = z.object({
  title: z.string().trim().min(2, "Add a title").max(160),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Add a URL name")
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes only"),
  category: z.string().trim().max(120),
  role: z.string().trim().max(120),
  type: z.string().trim().max(160),
  demo: z.boolean(),
  visible: z.boolean(),
  tagline: z.string().trim().max(400),
  overview: z.string().trim().max(3000),
  businessProblem: z.string().trim().max(3000),
  liveLink: optionalUrl,
  liveLabel: z.string().trim().max(120),
  codeLink: optionalUrl,
  tech: z.string().max(1000),
  gallery: z.string().max(5000),
  protects: z.string().max(5000),
  metrics: z.string().max(2000),
  sections: z.string().max(10000),
  testimonialQuote: z.string().trim().max(1000),
  testimonialName: z.string().trim().max(120),
  testimonialRole: z.string().trim().max(120),
  testimonialCompany: z.string().trim().max(120),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

/** Read the raw <form> fields into the shape the schema expects. */
export function readProjectForm(form: FormData): Record<string, unknown> {
  const text = (k: string) => String(form.get(k) ?? "");
  return {
    title: text("title"),
    slug: text("slug"),
    category: text("category"),
    role: text("role"),
    type: text("type"),
    demo: form.get("demo") === "on",
    visible: form.get("visible") === "on",
    tagline: text("tagline"),
    overview: text("overview"),
    businessProblem: text("businessProblem"),
    liveLink: text("liveLink"),
    liveLabel: text("liveLabel"),
    codeLink: text("codeLink"),
    tech: text("tech"),
    gallery: text("gallery"),
    protects: text("protects"),
    metrics: text("metrics"),
    sections: text("sections"),
    testimonialQuote: text("testimonialQuote"),
    testimonialName: text("testimonialName"),
    testimonialRole: text("testimonialRole"),
    testimonialCompany: text("testimonialCompany"),
  };
}

/** Turn validated form values into project content. Returns an error message for bad image lines. */
export function formToProject(
  v: ProjectFormValues
): { project: Project & { visible: boolean }; error?: undefined } | { error: string } {
  const gallery = textToPairs(v.gallery, "src", "caption");
  const badImage = gallery.find((g) => !imagePath.safeParse(g.src).success);
  if (badImage) {
    return { error: `Screenshot "${badImage.src}" must be a site path like /images/x.png or an https:// link.` };
  }

  const liveLabel =
    v.liveLabel || v.liveLink.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return {
    project: {
      slug: v.slug,
      title: v.title,
      category: v.category,
      role: v.role,
      type: v.type,
      demo: v.demo,
      visible: v.visible,
      tagline: v.tagline,
      overview: v.overview,
      businessProblem: v.businessProblem || undefined,
      liveLink: v.liveLink,
      liveLabel,
      codeLink: v.codeLink,
      tech: v.tech
        .split(/[,\n]/)
        .map((t) => t.trim())
        .filter(Boolean),
      gallery,
      protects: textToPairs(v.protects, "title", "body"),
      metrics: textToPairs(v.metrics, "value", "label"),
      sections: textToPairs(v.sections, "heading", "body"),
      testimonial: v.testimonialQuote
        ? {
            quote: v.testimonialQuote,
            name: v.testimonialName,
            role: v.testimonialRole,
            company: v.testimonialCompany,
          }
        : undefined,
    },
  };
}
