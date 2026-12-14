"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { saveProject, type FormState } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Initial values, already flattened to the text the form edits. */
export type ProjectFormDefaults = {
  title: string;
  slug: string;
  category: string;
  role: string;
  type: string;
  demo: boolean;
  visible: boolean;
  tagline: string;
  overview: string;
  businessProblem: string;
  liveLink: string;
  liveLabel: string;
  codeLink: string;
  tech: string;
  gallery: string;
  protects: string;
  metrics: string;
  sections: string;
  testimonialQuote: string;
  testimonialName: string;
  testimonialRole: string;
  testimonialCompany: string;
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[15px] outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 aria-[invalid=true]:border-red-500";

function slugify(s: string) {
  return s
    .toLowerCase()
    .split(/[—–]/)[0]
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function Field({
  name,
  label,
  hint,
  errors,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  errors?: string[];
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-900">
        {label}
      </label>
      {hint ? (
        <p id={`${name}-hint`} className="mb-1.5 text-xs leading-relaxed text-slate-500">
          {hint}
        </p>
      ) : null}
      {children}
      {errors?.length ? (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}

function Group({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-[220px_1fr]">
      <legend className="sr-only">{title}</legend>
      <div>
        <h2 className="font-semibold">{title}</h2>
        {description ? <p className="mt-1 text-sm leading-relaxed text-slate-500">{description}</p> : null}
      </div>
      <div className="space-y-5">{children}</div>
    </fieldset>
  );
}

export function ProjectForm({
  id,
  defaults: initial,
}: {
  id: string | null;
  defaults: ProjectFormDefaults;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveProject.bind(null, id),
    undefined
  );
  const fe = state?.fieldErrors ?? {};
  // After a failed save React resets the form to its defaults; feeding the
  // submitted values back in as defaults keeps what the owner typed.
  const defaults = { ...initial, ...(state?.values as Partial<ProjectFormDefaults>) };
  const [slug, setSlug] = useState(defaults.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(id));

  const a11y = (name: string, hint = false) => ({
    id: name,
    name,
    "aria-invalid": Boolean(fe[name]?.length) || undefined,
    "aria-describedby":
      [hint ? `${name}-hint` : "", fe[name]?.length ? `${name}-error` : ""].filter(Boolean).join(" ") ||
      undefined,
  });

  return (
    <form action={action} className="space-y-6">
      {state?.error ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.error}
        </p>
      ) : null}

      <Group title="Basics" description="What visitors see on the project card.">
        <Field name="title" label="Title" errors={fe.title}>
          <input
            {...a11y("title")}
            defaultValue={defaults.title}
            required
            className={inputClass}
            onChange={(e) => {
              if (!slugTouched) setSlug(slugify(e.target.value));
            }}
          />
        </Field>
        <Field
          name="slug"
          label="URL name"
          hint={`The project page lives at /en/projects/${slug || "your-name"}`}
          errors={fe.slug}
        >
          <input
            {...a11y("slug", true)}
            value={slug}
            required
            className={cn(inputClass, "font-mono text-sm")}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="category" label="Category" errors={fe.category}>
            <input {...a11y("category")} defaultValue={defaults.category} placeholder="Restaurant · Online Ordering" className={inputClass} />
          </Field>
          <Field name="type" label="What it is" errors={fe.type}>
            <input {...a11y("type")} defaultValue={defaults.type} placeholder="Ordering site for a 3-branch restaurant" className={inputClass} />
          </Field>
        </div>
        <Field name="role" label="Your role" errors={fe.role}>
          <input {...a11y("role")} defaultValue={defaults.role} placeholder="Designer & Developer" className={inputClass} />
        </Field>
        <Field name="tagline" label="One-line summary" errors={fe.tagline}>
          <textarea {...a11y("tagline")} defaultValue={defaults.tagline} rows={2} className={inputClass} />
        </Field>
        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-1">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="visible" defaultChecked={defaults.visible} className="size-4 accent-primary" />
            Show on the site
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="demo" defaultChecked={defaults.demo} className="size-4 accent-primary" />
            This is a demo, not paid client work
          </label>
        </div>
      </Group>

      <Group title="Links">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="liveLink" label="Live site" errors={fe.liveLink}>
            <input {...a11y("liveLink")} type="url" defaultValue={defaults.liveLink} placeholder="https://" className={inputClass} />
          </Field>
          <Field name="liveLabel" label="Link text" hint="Leave empty to show the address." errors={fe.liveLabel}>
            <input {...a11y("liveLabel", true)} defaultValue={defaults.liveLabel} className={inputClass} />
          </Field>
        </div>
        <Field name="codeLink" label="Source code" hint="Leave empty for client work with private code." errors={fe.codeLink}>
          <input {...a11y("codeLink", true)} type="url" defaultValue={defaults.codeLink} placeholder="https://github.com/…" className={inputClass} />
        </Field>
      </Group>

      <Group
        title="Screenshots"
        description="One per line: image path, then | and a caption. The first one is the card image."
      >
        <Field
          name="gallery"
          label="Images"
          hint="Put new images in public/images and write /images/name.png, or paste an https:// link."
          errors={fe.gallery}
        >
          <textarea
            {...a11y("gallery", true)}
            defaultValue={defaults.gallery}
            rows={4}
            placeholder="/images/menu.png | The full menu with photos and prices"
            className={cn(inputClass, "font-mono text-sm")}
          />
        </Field>
      </Group>

      <Group title="The story" description="Written for a business owner: what was wrong, and what you built.">
        <Field name="businessProblem" label="The problem" errors={fe.businessProblem}>
          <textarea {...a11y("businessProblem")} defaultValue={defaults.businessProblem} rows={4} className={inputClass} />
        </Field>
        <Field name="protects" label="What the owner gets" hint="One per line: headline | one sentence." errors={fe.protects}>
          <textarea
            {...a11y("protects", true)}
            defaultValue={defaults.protects}
            rows={4}
            placeholder="No order lost in the inbox. | Orders arrive on the branch's WhatsApp fully written."
            className={inputClass}
          />
        </Field>
        <Field
          name="metrics"
          label="Results in numbers"
          hint="One per line: number | label. Only add real numbers; leave empty if you don't have them."
          errors={fe.metrics}
        >
          <textarea {...a11y("metrics", true)} defaultValue={defaults.metrics} rows={3} placeholder="3 | Branches on one site" className={inputClass} />
        </Field>
      </Group>

      <Group title="Technical details" description="Shown lower on the page for people who want depth.">
        <Field name="overview" label="Overview" errors={fe.overview}>
          <textarea {...a11y("overview")} defaultValue={defaults.overview} rows={4} className={inputClass} />
        </Field>
        <Field name="sections" label="Sections" hint="One per line: heading | paragraph." errors={fe.sections}>
          <textarea {...a11y("sections", true)} defaultValue={defaults.sections} rows={4} className={inputClass} />
        </Field>
        <Field name="tech" label="Built with" hint="Separate with commas." errors={fe.tech}>
          <input {...a11y("tech", true)} defaultValue={defaults.tech} placeholder="Next.js 16, TypeScript, Tailwind v4" className={inputClass} />
        </Field>
      </Group>

      <Group title="Client quote" description="Optional. The quote block only appears when the quote is filled.">
        <Field name="testimonialQuote" label="Quote" errors={fe.testimonialQuote}>
          <textarea {...a11y("testimonialQuote")} defaultValue={defaults.testimonialQuote} rows={3} className={inputClass} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field name="testimonialName" label="Name">
            <input {...a11y("testimonialName")} defaultValue={defaults.testimonialName} className={inputClass} />
          </Field>
          <Field name="testimonialRole" label="Role">
            <input {...a11y("testimonialRole")} defaultValue={defaults.testimonialRole} className={inputClass} />
          </Field>
          <Field name="testimonialCompany" label="Business">
            <input {...a11y("testimonialCompany")} defaultValue={defaults.testimonialCompany} className={inputClass} />
          </Field>
        </div>
      </Group>

      <div className="sticky bottom-0 -mx-6 flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50/95 px-6 py-4 backdrop-blur">
        <Button asChild variant="ghost" className="rounded-full">
          <Link href="/admin">Cancel</Link>
        </Button>
        <Button type="submit" disabled={pending} className="rounded-full px-6">
          {pending ? "Saving…" : id ? "Save changes" : "Add project"}
        </Button>
      </div>
    </form>
  );
}
