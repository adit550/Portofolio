import { skills } from '../data/skills'

function Skills() {
  return (
    <section id="skills" className="bg-[var(--color-warm-white)] pb-0 pt-8 text-[var(--color-charcoal)] sm:pb-0 sm:pt-10 lg:pb-10 lg:pt-10">
      <div className="site-container">
        <div className="skills-shell">
          <div className="skills-tag-row reveal-item">
            <span className="skills-tag">Skills</span>
            <span className="skills-tag-line" />
          </div>

          <div className="skills-tools">
            {skills.map((skill) => (
              <article key={skill.name} className="skill-tool reveal-item">
                <span className="skill-tool-icon">
                  <img src={skill.icon} alt="" loading="lazy" />
                </span>
                <span className="skill-tool-name">{skill.name}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
