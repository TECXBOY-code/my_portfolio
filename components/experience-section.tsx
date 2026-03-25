// Education section showing academic background

import { GraduationCap, Calendar, MapPin } from "lucide-react"

export function ExperienceSection() {
  return (
    <section id="education" className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Education</h2>

        {/* Education Card */}
        <div className="relative border-l-2 border-accent pl-8 pb-8">
          {/* Timeline Dot */}
          <div className="absolute -left-3 top-2 w-5 h-5 bg-accent rounded-full border-4 border-background" />

          {/* Content */}
          <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-accent/10 rounded-lg">
                <GraduationCap className="w-8 h-8 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2">
                  Bachelor in Software Engineering with Multimedia
                </h3>
                <p className="text-accent font-medium text-lg mb-3">
                  Limkokwing University of Creative Technology
                </p>
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>Sep 2024 - Present</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>Freetown, Sierra Leone</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career Goals */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6">Career Goals</h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            I&apos;m actively seeking opportunities to contribute value, sharpen my technical skills, and grow within a forward-thinking organization. I&apos;m interested in roles such as:
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "Junior Developer",
              "IT Support",
              "Digital Assistant",
              "Operations Support",
              "Creative / Media Support",
              "Customer Service",
            ].map((role) => (
              <span
                key={role}
                className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium hover:border-accent transition-colors"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
