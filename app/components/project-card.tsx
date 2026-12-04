import type { Project } from "../site-data";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <div className={`project-visual visual-${project.visual}`}>
        <span className="visual-index">{project.label}</span>
        <div className="visual-art" aria-hidden="true">
          <span className="visual-orb" />
          <span className="visual-panel visual-panel-one" />
          <span className="visual-panel visual-panel-two" />
          <span className="visual-panel visual-panel-three" />
          <span className="visual-mark">{project.number}</span>
        </div>
        {project.href && <span className="visual-open" aria-hidden="true">↗</span>}
      </div>
      <div className="project-meta">
        <p className="project-type">{project.type}</p>
        <span className="project-number">{project.number}</span>
      </div>
      <h3>
        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer">
            {project.name}
          </a>
        ) : project.name}
      </h3>
      <p className="project-description">{project.description}</p>
      <p className="project-stack">{project.stack}</p>
      {project.caseStudy && (
        <a className="case-study-link" href={project.caseStudy}>
          Read the case study <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.source && (
        <a className="project-source-link" href={project.source} target="_blank" rel="noreferrer">
          Source <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}
