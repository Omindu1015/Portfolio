import { ArrowIcon } from "@/components/ArrowIcon";
import type { Project } from "@/lib/content";

export function ProjectTabs({ projects }: { projects: Project[] }) {
  return (
    <nav className="project-tabs" aria-label="Jump to a selected project" data-project-tabs>
      {projects.map((project, index) => (
        <a className="project-tab" href={`#project-${project.slug}`} key={project.slug}>
          <span className="project-tab__number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <strong>{project.title}</strong>
          <span className="project-tab__meta">
            {project.status} <ArrowIcon direction="down" />
          </span>
        </a>
      ))}
    </nav>
  );
}
