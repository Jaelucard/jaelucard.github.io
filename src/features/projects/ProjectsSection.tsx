import { useState } from 'react';
import { ProjectRow } from './ProjectRow';
import { projects } from './projects';
import type { Project, ProjectGroup } from './types';

type Filter = 'all' | ProjectGroup;

const filters: { id: Filter; label: string; items: Project[] }[] = [
  { id: 'all', label: 'All', items: projects },
  { id: 'ai', label: 'AI & backend', items: projects.filter((p) => p.group === 'ai') },
  { id: 'systems', label: 'Systems & hardware', items: projects.filter((p) => p.group === 'systems') },
];

export function ProjectsSection({
  onOpen,
  selectedId,
}: {
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
  selectedId: string | null;
}) {
  const [filter, setFilter] = useState(filters[0]);

  return (
    <section className="wrap projects" id="projects">
      <div className="projectHead">
        <h2 className="display section-title">Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((option) => (
            <button
              type="button"
              key={option.id}
              aria-pressed={filter.id === option.id}
              onClick={() => setFilter(option)}
            >
              {option.label}<span>{String(option.items.length).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="rows">
        {filter.items.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            selected={selectedId === project.id}
            onOpen={(trigger) => onOpen(project, trigger)}
          />
        ))}
      </div>
    </section>
  );
}
