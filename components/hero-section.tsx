import Image from "next/image"
import { Github } from "lucide-react"

export function HeroSection() {
  return (
    <section className="hero section" id="home" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Mohamed Lamin Koroma <span>(“Tec”)</span></p>
          <h1 id="hero-title">Software Engineer &amp; Systems Builder</h1>
          <p className="hero-intro">
            Software engineering student in Freetown, Sierra Leone, building practical systems for
            education, infrastructure and everyday problems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/TECXBOY"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <Image
            className="hero-image"
            src="/mohamed-profile-2027.JPG"
            alt="Mohamed Lamin Koroma"
            width={3829}
            height={3829}
            priority
          />
        </div>
      </div>
    </section>
  )
}
