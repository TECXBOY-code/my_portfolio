import { Github, Mail, MapPin } from "lucide-react"

export function ContactSection() {
  return (
    <section className="section section-tinted" id="contact" aria-labelledby="contact-title">
      <div className="container narrow-container">
        <p className="eyebrow">Get in touch</p>
        <h2 className="section-title" id="contact-title">
          Open to internships, junior developer roles and collaborations.
        </h2>
        <div className="contact-links">
          <a className="contact-link" href="mailto:koromamohamedlamin728@gmail.com">
            <Mail size={19} aria-hidden="true" />
            <span>Email Mohamed</span>
          </a>
          <a className="contact-link" href="https://github.com/TECXBOY" target="_blank" rel="noopener noreferrer">
            <Github size={19} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <p className="contact-location">
            <MapPin size={19} aria-hidden="true" />
            <span>Freetown, Sierra Leone</span>
          </p>
        </div>
      </div>
    </section>
  )
}
