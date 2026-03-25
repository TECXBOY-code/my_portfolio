// Hero section with name, profession, and call-to-action buttons

import Image from "next/image"
import { Github, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 py-20 bg-background">
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div>
            <p className="text-accent font-semibold mb-2">Hi, I&apos;m Mohamed Lamin Koroma</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Software Engineer &amp; Systems Builder
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              I build practical systems — from automation tools to cross-platform applications — focused on performance, simplicity, and real-world use.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 mb-8 text-muted-foreground">
              <MapPin size={18} className="text-accent" />
              <span>Freetown, Sierra Leone</span>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="#projects"
                className="px-8 py-3 bg-accent text-background rounded-lg hover:bg-accent/90 transition-colors font-semibold"
              >
                View Projects
              </a>
              <a
                href="https://github.com/mohamedlaminkoroma"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-border rounded-lg hover:border-accent transition-colors font-semibold inline-flex items-center gap-2"
              >
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>

          {/* Right side - Profile image */}
          <div className="flex justify-center">
            <div className="w-72 h-72 rounded-lg overflow-hidden shadow-xl border border-border">
              <Image
                src="/mohamed-profile.jpg"
                alt="Mohamed Lamin Koroma"
                width={288}
                height={288}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
