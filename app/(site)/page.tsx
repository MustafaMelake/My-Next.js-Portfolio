import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { getPublicProjects } from "@/lib/project-store";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Web Developer",
  description:
    "Web developer building online ordering, online stores and dashboards for restaurants, shops and service businesses, in Arabic and English.",
  image: `${SITE_URL}/images/IMG_0701.jpeg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "E-commerce",
    "Prisma",
    "PostgreSQL",
    "Arabic / RTL",
  ],
  sameAs: [
    "https://github.com/MustafaMelake",
    "https://www.linkedin.com/in/mustafa-melake-002b37379/",
    "https://www.instagram.com/mustafamelake/",
  ],
};

export default async function Home() {
  const projects = await getPublicProjects();

  return (
    <div>
      <JsonLd data={personJsonLd} />
      <Hero />
      <ProjectsSection projects={projects} />
      <ServicesSection liveSlugs={projects.map((p) => p.slug)} />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
