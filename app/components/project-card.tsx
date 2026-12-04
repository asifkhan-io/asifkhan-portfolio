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
            width={800}
            height={533}
            alt={project.visual === "flow"
              ? "Reservation automation flow from a booking webhook through Airtable and Google Sheets to an AI-written SMS follow-up"
              : `${project.name} live website screenshot shown in a laptop frame`}
            sizes={featured
              ? "(max-width: 700px) 80vw, 800px"
              : "(max-width: 700px) 80vw, (max-width: 1280px) 40vw, 400px"}
          />
          {project.visual !== "flow" && <span className="laptop-base" aria-hidden="true" />}
        </div>
      </div>
      <div className="project-meta">
        <p className="project-type">{project.type}</p>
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
