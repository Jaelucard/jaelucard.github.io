import { ExperienceRow } from './ExperienceRow';
import { experience } from './experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="section wrap">
      <div className="titlebar">
        <h2 className="display section-title">Experience</h2>
        <div className="tag">Work history</div>
      </div>
      {experience.map((entry) => (
        <ExperienceRow key={entry.organization} entry={entry} />
      ))}
    </section>
  );
}
