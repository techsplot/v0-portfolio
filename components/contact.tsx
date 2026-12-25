import { site } from "@/data/site"
import { CopyEmail } from "./copy-email"

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="glass contact-panel">
          <h2 className="section-title">Let&apos;s talk</h2>
          <p className="section-text">
            Hiring for a full-time role, or have a project in mind? Send me an email and tell me about it.
          </p>
          <div className="contact-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail email={site.email} />
          </div>
          <div className="contact-links">
            {site.links.map((link) => (
              <a key={link.name} href={link.url}>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
