import type { Experience } from './experience';

export function ExperienceRow({ entry }: { entry: Experience }) {
  return (
    <details className="job">
      <summary>
        <h3>{entry.title}</h3>
        <div>{entry.organization}</div>
        <time>{entry.time}</time>
        <b aria-hidden="true">+</b>
      </summary>
      <p>{entry.note}</p>
    </details>
  );
}
