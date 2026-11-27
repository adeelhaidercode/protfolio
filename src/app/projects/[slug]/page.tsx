import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.tagline, url: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="container-page pt-28 pb-24">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 rounded-full px-1 text-sm font-semibold text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="size-4" aria-hidden /> {site.projects.backLabel}
      </Link>
      <div className="mt-6 overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
        <ProjectDetails project={project} headingLevel="h1" titleId="project-title" />
      </div>
      <Link
        href={`/projects/${next.slug}`}
        className="group mt-8 flex items-center justify-between rounded-[var(--radius-card)] border border-border bg-surface p-6 transition hover:border-primary hover:shadow-glow"
      >
        <span>
          <span className="block font-mono text-xs font-semibold tracking-wider text-muted uppercase">{site.projects.nextLabel}</span>
          <span className="font-display mt-1 block text-2xl font-semibold">{next.title}</span>
        </span>
        <ArrowRight className="size-6 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}
