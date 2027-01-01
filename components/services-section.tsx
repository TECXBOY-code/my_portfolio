const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "HTML", "CSS", "PHP", "Swift"],
  },
  {
    title: "Frameworks and data",
    skills: ["Flutter", "SwiftUI", "FastAPI", "PostgreSQL"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Figma", "VS Code", "Vercel"],
  },
  {
    title: "Design",
    skills: ["UI/UX", "Graphic design", "Photography", "Video editing"],
  },
]

export function ServicesSection() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Technologies and practice</p>
          <h2 className="section-title" id="skills-title">Skills</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tag-list">
                {group.skills.map((skill) => (
                  <li className="tag" key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
