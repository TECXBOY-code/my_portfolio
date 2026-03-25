// Projects section showcasing your work

"use client"

import { Github, ExternalLink } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Cross-Platform File Sharing System",
      description: "Works across iOS, Android, Windows. No accounts required. Privacy-first architecture.",
      tags: ["Flutter", "Cross-Platform", "File Sharing"],
      featured: true,
    },
    {
      title: "Automation Tools",
      description: "Building practical automation scripts and tools for everyday tasks and workflows.",
      tags: ["Python", "Automation", "Scripts"],
    },
    {
      title: "Mobile Applications",
      description: "Cross-platform mobile apps focused on user experience and performance.",
      tags: ["Flutter", "Mobile", "UI/UX"],
    },
    {
      title: "System-Level Tools",
      description: "Low-level system tools and utilities for optimization and troubleshooting.",
      tags: ["System Tools", "Debugging", "Optimization"],
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">Practical systems built with performance and simplicity in mind</p>
        </div>

        {/* Featured Project */}
        {projects.filter(p => p.featured).map((project, index) => (
          <div key={index} className="mb-12 p-8 bg-card border-2 border-accent rounded-lg">
            <span className="text-accent text-sm font-medium mb-2 block">Featured Project</span>
            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-muted-foreground mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Project Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, index) => (
            <div
              key={index}
              className="p-6 bg-card border border-border rounded-lg hover:border-accent transition-colors"
            >
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-background border border-border text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Link */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/mohamedlaminkoroma"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent/90 text-background rounded-lg transition-all hover:gap-3 font-medium"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
