// About section with bio and skills display

import { Code, Brain, Users, Lightbulb, Camera, Globe } from "lucide-react"

export function AboutSection() {
  const technicalSkills = [
    { name: "Software Engineering", level: 75 },
    { name: "Basic Programming Concepts", level: 80 },
    { name: "Computer Systems", level: 85 },
    { name: "Digital Platforms & Tools", level: 90 },
    { name: "Troubleshooting & Testing", level: 85 },
  ]

  const softSkills = [
    { name: "Problem Solving", level: 90 },
    { name: "Critical Thinking", level: 85 },
    { name: "Communication Skills", level: 90 },
    { name: "Team Collaboration", level: 85 },
    { name: "Adaptability", level: 90 },
  ]

  const languages = [
    { name: "English", level: "Fluent" },
    { name: "French", level: "Intermediate" },
    { name: "Kuranko", level: "Native" },
  ]

  const hobbies = [
    { icon: Code, name: "Coding Challenges", description: "Solving programming problems and logic puzzles" },
    { icon: Camera, name: "Digital Photography", description: "Capturing moments through a lens" },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Bio Section */}
          <div>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I&apos;m a software engineering student focused on building real-world solutions. I work on automation, mobile apps, and system-level tools, with a strong interest in simplifying complex problems and creating efficient user experiences.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I possess solid technical awareness, a sharp eye for detail, and the ability to learn new systems and tools quickly. I&apos;m comfortable working independently or as part of a team, following instructions accurately, and taking initiative when needed.
            </p>

            {/* Languages */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-accent" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="px-4 py-2 bg-background border border-border rounded-lg text-sm"
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-muted-foreground ml-2">({lang.level})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hobbies */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Hobbies & Interests</h3>
              <div className="space-y-3">
                {hobbies.map((hobby) => {
                  const Icon = hobby.icon
                  return (
                    <div key={hobby.name} className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-accent mt-0.5" />
                      <div>
                        <p className="font-medium">{hobby.name}</p>
                        <p className="text-sm text-muted-foreground">{hobby.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Skills Section with Progress Bars */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">Skills & Expertise</h3>
            <div className="space-y-8">
              {/* Technical Skills */}
              <div>
                <h4 className="font-semibold text-accent mb-4 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Technical Skills
                </h4>
                <div className="space-y-3">
                  {technicalSkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-card border border-border rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-accent to-accent/60 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div>
                <h4 className="font-semibold text-accent mb-4 flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  Soft Skills
                </h4>
                <div className="space-y-3">
                  {softSkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-card border border-border rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-accent to-accent/60 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
