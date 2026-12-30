import type { Project } from './types';
import { InstrumentMark } from './InstrumentMark';

export function ProjectRow({
  project,
  selected,
  onOpen,
}: {
  project: Project;
  selected: boolean;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      className={`classification-row project-row${project.fastest ? ' fastest' : ''}`}
      aria-haspopup="dialog"
      aria-expanded={selected}
      onClick={(event) => onOpen(event.currentTarget)}
    >
      <span className="classification-position display">
        <span className="classification-caption">Round</span>
        {project.round}
      </span>
      <span className="classification-entry">
        <span className="classification-name-line">
          <span className="classification-name">{project.title}</span>
          {project.fastest && <span className="classification-badge mono">Fastest Lap</span>}
        </span>
        <span className="classification-org">{project.summary}</span>
      </span>
      <span className="project-instrument mono"><InstrumentMark name={project.instrument} />{project.exampleLabel}</span>
      <span className="classification-meta mono">{project.category}<span className="mobile-view"> · {project.exampleLabel}</span></span>
      <span className="classification-meta mono">{project.year}</span>
      <span className="classification-open" aria-hidden="true">+</span>
    </button>
  );
}
