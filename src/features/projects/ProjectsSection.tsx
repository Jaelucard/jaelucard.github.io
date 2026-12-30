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
          <p>Select a project to see what I built and how it works.</p>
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
              {project.media.kind === 'result' && <p><strong>{project.media.value}</strong> · {project.media.context}</p>}
              <p>{project.role} · {project.stack.join(' · ')} · {project.year}</p>
              {project.link && <a href={project.link}>{project.linkLabel ?? 'View source'} ↗</a>}
              {project.evidence && <> · <a href={project.evidence.href}>{project.evidence.label} ↗</a></>}
            </article>
          ))}
        </noscript>
      </div>
    </section>
  );
}
