import { Icon } from '../../components/Icon';
import type { Project } from './types';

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
      id={`project-${project.id}`}
      className={`project ${project.id}`}
      aria-haspopup="dialog"
      aria-expanded={selected}
      onClick={(event) => onOpen(event.currentTarget)}
    >
      <b className="place display">{project.round}</b>
      <div className="name">
        <h3>{project.name}</h3>
        {project.course && <small className="course">{project.course}</small>}
        {project.fastest && <span className="fast"><Icon kind="stopwatch" />Fastest lap</span>}
      </div>
      <span className="result">{project.result}</span>
      <span className="type">{project.category}</span>
      <Icon kind="detail" />
    </button>
  );
}
