"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/data/projects";
import { Modal } from "@/components/ui/Modal";
import { ProjectDetails } from "./ProjectDetails";

/** Rendered by the intercepting route @modal/(.)projects/[slug]. */
export function ProjectModal({ project }: { project: Project }) {
  const router = useRouter();
  const close = useCallback(() => {
    // If the modal was opened in-app, go back (restores the filtered list URL);
    // otherwise fall back to the home page.
    if (window.history.length > 1) router.back();
    else router.push("/#projects", { scroll: false });
  }, [router]);

  return (
    <Modal onClose={close} labelledBy={`modal-${project.slug}-title`} layoutId={`project-${project.slug}`}>
      <ProjectDetails project={project} titleId={`modal-${project.slug}-title`} />
    </Modal>
  );
}
