import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectForm } from "../ProjectForm";

export default function NewProjectPage() {
  return (
    <>
      <Link href="/admin" className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900">
        <ArrowLeft size={14} aria-hidden />
        All projects
      </Link>
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Add a project</h1>
      <ProjectForm
        id={null}
        defaults={{
          title: "",
          slug: "",
          category: "",
          role: "Designer & Developer",
          type: "",
          demo: false,
          visible: true,
          tagline: "",
          overview: "",
          businessProblem: "",
          liveLink: "",
          liveLabel: "",
          codeLink: "",
          tech: "",
          gallery: "",
          protects: "",
          metrics: "",
          sections: "",
          testimonialQuote: "",
          testimonialName: "",
          testimonialRole: "",
          testimonialCompany: "",
        }}
      />
    </>
  );
}
