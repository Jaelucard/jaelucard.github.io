import { ProjectRow } from './ProjectRow';
import { projects } from './projects';
import type { Project } from './types';

export function ProjectsSection({
  onOpen,
  selectedId,
}: {
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
  selectedId: string | null;
}) {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Selected Work</p>
          <p className="mono section-index">SEC · 01</p>
        </div>
        <div className="project-heading">
          <h2 className="section-title display red">Projects</h2>
          <p>One lap, five views. Open a project to try its ideas on a simulated drive through Marina Bay.</p>
        </div>
        <div className="classification-list">
          {projects.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              selected={selectedId === project.id}
              onOpen={(trigger) => onOpen(project, trigger)}
            />
          ))}
        </div>
        <noscript>
          {projects.map(project => (
            <article className="static-round" key={project.id}>
              <h3>{project.round} · {project.title}</h3>
              <p>{project.description}</p>
              <p>{project.role} · {project.stack} · {project.year}</p>
              <a href={project.link}>{project.linkLabel}</a>
            </article>
          ))}
        </noscript>
      </div>
    </section>
  );
}
