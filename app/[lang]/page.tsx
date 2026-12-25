import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import DemosSection from "@/components/DemosSection";
import Hero from "@/components/HeroSection";
import ProcessSection from "@/components/ProcessSection";
import ProjectsSection from "@/components/ProjectsSection";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { getPublicProjects } from "@/lib/project-store";
import { getDict, isLang, type Lang } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "en";
  const projects = await getPublicProjects(lang);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: `${SITE_URL}/${lang}`,
    jobTitle: lang === "ar" ? "مطوّر مواقع" : "Web Developer",
    description: getDict(lang).meta.description,
    image: `${SITE_URL}/images/IMG_0701.jpeg`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    knowsAbout: ["Websites", "Online ordering", "E-commerce", "Next.js", "Supabase", "AI chat assistants", "Arabic / RTL"],
    sameAs: [
      "https://github.com/MustafaMelake",
      "https://www.linkedin.com/in/mustafa-melake-002b37379/",
      "https://www.instagram.com/mustafamelake/",
    ],
  };

  return (
    <div>
      <JsonLd data={personJsonLd} />
      <Hero lang={lang} />
      <DemosSection lang={lang} />
      <ProjectsSection projects={projects} lang={lang} />
      <ProcessSection lang={lang} />
      <AboutSection lang={lang} />
      <ContactSection lang={lang} />
    </div>
  );
}
