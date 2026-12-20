import { skills } from '../data/content'

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-label="Skills and tools">
      <div className="section-inner">
        <div className="skills-layout">
          <div className="skills-intro reveal">
            <span className="section-index">04 / Capabilities</span>
            <h2 className="section-heading">
              <span className="line">Skills</span>
              <span className="line">&amp; <em>tools.</em></span>
            </h2>
            <p className="skills-lead">
              A growing set of skills shaped by coursework, self-initiated projects, and visual exploration.
            </p>
            <div className="skills-aside-note">
              <span className="meta-line">Approach</span>
              <p>Tool-agnostic in thinking, deliberate in craft. The idea leads; the tool follows.</p>
            </div>
          </div>

          <div className="skills-content reveal reveal-delay-1">
            <ul className="skills-list">
              {skills.map((skill, i) => (
                <li className="skill-item" key={skill.name}>
                  <span className="skill-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-note">{skill.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
