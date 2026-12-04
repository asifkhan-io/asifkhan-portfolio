import type { Project } from "../site-data";
import Image from "next/image";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <div className={`project-visual visual-${project.visual}`}>
        <span className="visual-index">{project.category}</span>
        <div className="project-device-frame">
          <div className="device-chrome" aria-hidden="true"><i /><i /><i /><span>{project.name}</span></div>
          <Image
            className="project-screenshot"
            src={project.image}
            alt={`${project.name} interface preview (placeholder artwork)`}
            fill
            sizes={featured ? "(max-width: 700px) 100vw, 90vw" : "(max-width: 700px) 100vw, 50vw"}
          />
        </div>
      </div>
      <div className="project-meta">
        <p className="project-type">{project.type}</p>
        <span className="project-number">{project.number}</span>
      </div>
      <h3>{project.name}</h3>
      <p className="project-outcome">{project.outcome}</p>
      <p className="project-description">{project.description}</p>
      <p className="project-stack">{project.stack}</p>
      <nav className="project-links" aria-label={`${project.name} links`}>
        {project.href ? <a href={project.href} target="_blank" rel="noreferrer">Live <span aria-hidden="true">↗</span></a> : <span>Live demo unavailable</span>}
        {project.source ? <a href={project.source} target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a> : <span>Source unavailable</span>}
        {project.caseStudy ? <a href={project.caseStudy}>Case study <span aria-hidden="true">↗</span></a> : <span>Case study soon</span>}
      </nav>
    </article>
  );
}
