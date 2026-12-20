import { profile } from '../data/content'

export default function About() {
  return (
    <section className="section about" id="about" aria-label="About">
      <div className="section-inner">
        <div className="about-grid">
          <figure className="about-portrait reveal">
            <div className="about-portrait-frame img-reveal">
              <img
                src={profile.portrait}
                alt={profile.portraitAlt}
                loading="lazy"
                decoding="async"
                width="1200"
                height="1600"
              />
              <span className="img-tag">Portrait / Placeholder</span>
            </div>
            <figcaption className="about-portrait-note">
              <span className="note-index">[Fig. 02]</span>
              <span>Replace this with your own portrait. A calm, natural photo works best.</span>
            </figcaption>
          </figure>

          <div className="about-content">
            <div className="reveal">
              <span className="section-index">02 / About</span>
              <p className="eyebrow">The person behind the work</p>
              <h2 className="about-lead">{profile.aboutLead}</h2>
            </div>

            <div className="about-body reveal reveal-delay-1">
              {profile.aboutBody.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="about-details reveal reveal-delay-2">
              <div className="detail-block">
                <span className="detail-label">Design philosophy</span>
                <ul className="philosophy-list">
                  {profile.philosophy.map((item) => (
                    <li key={item.label}>
                      <span className="philosophy-name">{item.label}</span>
                      <span className="philosophy-text">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-block">
                <span className="detail-label">Creative interests</span>
                <ul className="detail-list">
                  {profile.interests.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about-signature reveal reveal-delay-3">
              <span className="signature-mark" aria-hidden="true">&mdash;</span>
              <div>
                <span className="signature-name">{profile.name}</span>
                <span className="signature-role">{profile.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
