import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import type { Project } from "@/lib/content";

export function ProjectPlate({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const dark = project.slug === "location-intelligence";

  return (
    <article
      className={`project-plate${dark ? " project-plate--dark" : ""}`}
      id={`project-${project.slug}`}
      data-project-plate
    >
      <div className="project-meta" data-project-meta>
        <span>Selected work / {String(index + 1).padStart(2, "0")}</span>
        <span>{project.status}</span>
        <span>{project.period}</span>
      </div>
      <div className="project-grid">
        <div className="project-copy" data-project-copy>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <dl className="project-notes">
            <div>
              <dt>Context</dt>
              <dd>{project.context}</dd>
            </div>
            <div>
              <dt>Contribution</dt>
              <dd>{project.contribution}</dd>
            </div>
          </dl>
          <ul className="tag-list" aria-label="Technologies and methods">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="text-link" href={`/work/${project.slug}`}>
            Read case study <ArrowIcon />
          </Link>
        </div>
        <figure data-project-figure>
          <div className="project-media" data-parallax>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 55vw"
              quality={88}
            />
          </div>
          <figcaption>
            Conceptual visual — no proprietary interface or private data shown.
          </figcaption>
        </figure>
      </div>
    </article>
  );
}
