import { Fragment, useState } from 'react';
import { rascasseInstagram } from '../contact/rascasse';
import { projects } from '../projects/projects';
import type { Project } from '../projects/types';
import { skillGroups } from './skills';

const matches = (skill: string) => projects.filter(project => project.stack.includes(skill));

export function SkillsSection({ onOpen }: { onOpen: (project: Project, trigger: HTMLButtonElement) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="section quali" id="skills">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Driver Profile</p>
          <p className="mono section-index">SEC · 02</p>
        </div>

        <div className="quali-poster reveal">
          <p className="eyebrow">Singapore University of Technology and Design · Computer Science and Design</p>
          <h2 className="quali-title display">About <em>&amp;</em> Skills</h2>
          <p className="eyebrow">Hangzhou, China</p>
        </div>

        <div className="quali-cols">
          <div className="reveal">
            <h3 className="eyebrow">Profile</h3>
            <p>I’m Jarrod Low, a third-year SUTD student on exchange at Zhejiang University in Hangzhou.</p>
            <p>I build AI agents and test how they handle real requests. My task assistant, Xiaoming,
              asks for clarification when a request could refer to two tasks. I also built PatchProof
              to catch mistakes that a higher overall score can hide.</p>
            <p>At MolarData, I checked the labels used to train computer vision models.
              My team of five also placed first on the private leaderboard of a Kaggle
              competition to detect AI-generated text.</p>
            <p>I freestyle in hip-hop battles and race in the simulator. My goal is to fund my own
              seat in a European GT3 championship.</p>
            <a className="creative-link" href={rascasseInstagram} target="_blank" rel="noopener noreferrer">
              <span className="mono">My creative outlet · Instagram</span>
              <strong>Rascasse Productions <span aria-hidden="true">↗</span></strong>
            </a>
            <p className="profile-quote">Find the limit, work out why it is there, then <em>move it.</em></p>
          </div>

          <div className="reveal">
            <h3 className="eyebrow">Skills</h3>
            <p className="skill-hint">Follow <span>↗</span> to see where I used each skill.</p>
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h4>{group.title}</h4>
                <div className="chips">
                  {group.skills.map(skill => matches(skill).length
                    ? <Fragment key={skill}>
                      <button type="button" className="chip" aria-expanded={selected === skill}
                        onClick={() => setSelected(selected === skill ? null : skill)}>
                        {skill} <span aria-hidden="true">↗</span>
                      </button>
                      <noscript><span className="chip">{skill}</span></noscript>
                    </Fragment>
                    : <span className="chip" key={skill}>{skill}</span>)}
                </div>
                {selected && group.skills.includes(selected) && (
                  <div className="skill-projects">
                    {matches(selected).map(project => (
                      <button type="button" key={project.id} aria-haspopup="dialog" onClick={event => onOpen(project, event.currentTarget)}>
                        <span className="mono">{project.round}</span> {project.title} <span aria-hidden="true">→</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
