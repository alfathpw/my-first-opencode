import { profile } from '../data/content'

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-label="Contact">
      <div className="contact-inner">
        <div className="contact-grid">
          <div className="contact-left reveal">
            <span className="section-index">05 / Contact</span>
            <p className="eyebrow eyebrow--dark">Let's make something meaningful</p>
            <h2 className="contact-heading">
              <span className="line">Let&apos;s</span>
              <span className="line"><em>connect.</em></span>
            </h2>
            <p className="contact-lead">
              Open for collaborations, creative projects, internships, and visual conversations.
              If you have an idea, a brief, or just want to say hello — I&apos;d love to hear it.
            </p>
          </div>

          <div className="contact-details reveal reveal-delay-1">
            <p className="contact-label">Contact details</p>
            <ul className="contact-list">
              <li className="contact-row">
                <span className="contact-type">Email</span>
                <a className="contact-value" data-magnetic href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li className="contact-row">
                <span className="contact-type">Instagram</span>
                <a className="contact-value" data-magnetic href={profile.instagram.url} target="_blank" rel="noreferrer noopener">
                  {profile.instagram.label}
                </a>
              </li>
              <li className="contact-row">
                <span className="contact-type">Behance</span>
                <a className="contact-value" data-magnetic href={profile.behance.url} target="_blank" rel="noreferrer noopener">
                  {profile.behance.label}
                </a>
              </li>
            </ul>
            <p className="contact-availability">
              <span className="avail-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
