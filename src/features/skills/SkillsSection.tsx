import { skillGroups } from './skills';

export function SkillsSection() {
  return (
    <section id="about" className="about section">
      <div className="wrap">
        <div className="titlebar">
          <h2 className="display section-title">About</h2>
          <div className="tag">Hangzhou, China</div>
        </div>
        <div className="profile">
          <div className="bio">
            <p>
              I’m Jarrod Low Chan Sian <span lang="zh">(刘承宪)</span>, a third-year Computer Science and
              Design student at SUTD. I’m spending the year at Zhejiang University in Hangzhou.
            </p>
            <p>
              At MolarData, I checked the image labels used to train vision models. Now I test whether
              a change to a prompt breaks something a model used to get right.
            </p>
            <p>Away from the keyboard, I freestyle in hip-hop battles and race in the simulator.</p>
          </div>
          <div className="vita">
            <h3 className="tag">Education</h3>
            <div>
              <strong>Singapore University of Technology and Design</strong>
              <p>B.Eng. in Computer Science and Design<br />Expected graduation · May 2028</p>
            </div>
            <div>
              <strong>Zhejiang University</strong>
              <p>
                Global Innovation Internships (GII) · Sep 2026 to Aug 2027<br />
                TIIDE scholarship · Sep to Dec 2025
              </p>
            </div>
          </div>
        </div>
        <div id="skills" className="skills">
          {skillGroups.map(({ title, skills }) => (
            <div key={title}>
              <h3 className="tag">{title}</h3>
              <p>{skills.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
