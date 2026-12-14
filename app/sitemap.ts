import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LANGS } from "@/lib/i18n";
import { DEMOS } from "@/lib/demos";
import { getPublicProjects } from "@/lib/project-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const projects = await getPublicProjects();
  const both = (path: string) => ({
    languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}${path}`])),
  });
  return [
    ...LANGS.map((lang) => ({
      url: `${SITE_URL}/${lang}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: both(""),
    })),
    ...LANGS.flatMap((lang) =>
      projects.map((project) => ({
        url: `${SITE_URL}/${lang}/projects/${project.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: both(`/projects/${project.slug}`),
      }))
    ),
    ...DEMOS.filter((d) => !d.external).map((d) => ({
      url: `${SITE_URL}${d.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
