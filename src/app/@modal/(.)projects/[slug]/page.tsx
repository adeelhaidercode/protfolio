import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ProjectModal } from "@/components/projects/ProjectModal";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Intercepting route: opening a project from the home page shows it in a modal. */
export default async function ProjectModalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectModal project={project} />;
}
