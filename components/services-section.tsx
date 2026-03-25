// Skills section showcasing main areas of expertise

import { Code, Cpu, Wrench, Lightbulb, Users, Zap } from "lucide-react"

export function ServicesSection() {
  const skills = [
    {
      icon: Code,
      title: "Engineering",
      items: ["Flutter", "Debugging", "System Tools"],
    },
    {
      icon: Lightbulb,
      title: "Systems Thinking",
      items: ["Problem Solving", "Automation", "Optimization"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">What I Do</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Building practical solutions with a focus on performance and simplicity
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={index}
                className="p-8 bg-background rounded-lg border border-border hover:border-accent transition-colors"
              >
                <Icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-4">{skill.title}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
