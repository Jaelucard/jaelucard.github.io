import { useLayoutEffect, useRef } from 'react';
import { ProjectEvidence } from '../features/projects/ProjectEvidence';
import type { Project } from '../features/projects/types';
import { Icon } from './Icon';

export function DetailPanel({
  project,
  onDismiss,
}: {
  project: Project;
  onDismiss: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`drawer ${project.id}`}
      aria-labelledby="project-label"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <article>
        <div className="cap">
          <span className="tag">Project {project.round} / {project.role}</span>
          <button type="button" onClick={onDismiss} aria-label="Close details">
            Close <Icon kind="close" />
          </button>
        </div>
        <div className="detail">
          <h2 id="project-label" className="display">{project.name}</h2>
          {project.stack && (
            <div className="stack">
              {project.date && <time>{project.date}</time>}
              {project.stack}
            </div>
          )}
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="evidence">
            {project.links.map(([label, url], index) => (
              <a
                className={index === 0 ? 'pill solid' : 'pill'}
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            ))}
          </div>
          <ProjectEvidence media={project.media} />
          <p className="caption">{project.note}</p>
        </div>
      </article>
    </dialog>
  );
}
