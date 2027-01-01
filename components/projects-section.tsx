import { featuredProjects, otherProjects } from "@/lib/projects"

export function ProjectsSection() {
  return (
    <>
      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title" id="projects-title">Featured Projects</h2>
          </div>
          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <article className="project-card featured-card" key={project.name}>
                <div className="project-card-heading">
                  <h3>{project.name}</h3>
                  <span className="status-label">{project.status}</span>
                </div>
                {project.problem && (
                  <div className="project-detail">
                    <h4>Problem</h4>
                    <p>{project.problem}</p>
                  </div>
                )}
                {project.solution && (
                  <div className="project-detail">
                    <h4>Solution</h4>
                    <p>{project.solution}</p>
                  </div>
                )}
                {project.role && (
                  <div className="project-detail">
                    <h4>My role</h4>
                    <p>{project.role}</p>
                  </div>
                )}
                {project.summary && (
                  <div className="project-detail">
                    <h4>Overview</h4>
                    <p>{project.summary}</p>
                  </div>
                )}
                {project.tech && (
                  <div className="project-detail">
                    <h4>{project.name === "UniHub" ? "Planned stack" : "Stack"}</h4>
                    <ul className="tag-list" aria-label="Technologies">
                      {project.tech.map((technology) => (
                        <li className="tag" key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.highlight && <p className="project-highlight">{project.highlight}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="more-work" aria-labelledby="more-work-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Other work</p>
            <h2 className="section-title" id="more-work-title">More Work</h2>
          </div>
          <div className="more-work-grid">
            {otherProjects.map((project) => (
              <article className="project-card compact-card" key={project.name}>
                <div className="project-card-heading">
                  <h3>{project.name}</h3>
                  <span className="status-label">{project.status}</span>
                </div>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
