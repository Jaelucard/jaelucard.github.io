import { Fragment, useState } from 'react';
import { rascasseInstagram } from '../contact/rascasse';
import { projects } from '../projects/projects';
import type { Project } from '../projects/types';
import { skillGroups, projectSkills } from './skills';

const matches = (skill: string) => projects.filter(project => project.stack.includes(skill) || projectSkills[project.id]?.includes(skill));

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
            <p>I’m Jarrod Low, a third-year Computer Science and Design student at SUTD, currently on exchange at Zhejiang University in Hangzhou.</p>
            <p>I work on Elo, a career planning platform for people in Singapore. Recently, I made it possible to retry a coffee chat request after a page reload if the user never got confirmation.</p>
            <p>I built Grimore to answer a question I kept coming back to: <em>What changed my mind?</em> Its local interface lets me search my notes and trace a decision back to the evidence behind it.</p>
            <p>With Xiaoming, my Chinese-language task agent, I test when it should ask for clarification. If two meetings match a request, it needs to know which one I mean before it deletes anything.</p>
            <p>My team of five placed first on the private leaderboard in a Kaggle competition to detect AI-generated text. At MolarData, I checked training labels for computer vision models.</p>
            <p>Outside of code, I freestyle in hip-hop battles and race in the simulator. My goal is to fund my own seat in a European GT3 championship.</p>
            <a className="creative-link" href={rascasseInstagram} target="_blank" rel="noopener noreferrer">
              <span className="mono">My creative outlet · Instagram</span>
              <strong>Rascasse Productions <span aria-hidden="true">↗</span></strong>
            </a>
            <p className="profile-quote">Find the limit, work out why it is there, then <em>move it.</em></p>
          </div>

          <div className="reveal">
            <h3 className="eyebrow">Skills</h3>
            <p className="skill-hint">Select a skill marked <span>↗</span> to see the projects behind it.</p>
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
