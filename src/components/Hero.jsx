import { profile, projects } from '../data/content'
import KineticText from './KineticText'

export default function Hero() {
  const total = String(projects.length).padStart(2, '0')
  const disciplines = 5

  const handleScroll = (e, href) => {
    e.preventDefault()
    const el = document.getElementById(href.replace('#', ''))
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.pushState(null, '', href)
    } else {
      window.location.hash = href
    }
  }

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob--float-a hero-blob--blue" />
        <span className="blob blob--float-b hero-blob--coral" />
        <span className="blob blob--float-c hero-blob--lime" />
        <span className="hero-star">✳</span>
      </div>
      <div className="hero-inner">
        <div className="hero-top reveal">
          <div className="hero-top-left">
            <p className="eyebrow">Personal Portfolio / 2026</p>
            <p className="hero-role">
              Visual Communication Design <span aria-hidden="true">/</span> DKV Student
            </p>
          </div>
          <div className="hero-top-right">
            <p className="hero-meta">Based in {profile.location}</p>
            <p className="hero-meta">{profile.availability}</p>
          </div>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line"><KineticText text={profile.firstName} by="char" start={0} /></span>
          <span className="hero-title-line hero-title-line--indent"><KineticText text={profile.lastName} by="char" start={profile.firstName.length} /></span>
        </h1>

        <div className="hero-grid">
          <div className="hero-intro-block reveal reveal-delay-2">
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="inline-link" data-magnetic href="#works" onClick={(e) => handleScroll(e, '#works')}>
                <span>View selected works</span>
                <span className="arrow" aria-hidden="true">&darr;</span>
              </a>
              <div className="hero-scroll-hint" aria-hidden="true">
                <span className="scroll-line" />
                <span>Scroll</span>
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-num">{total}</span>
                <span className="stat-label">Selected projects</span>
              </div>
              <div className="stat">
                <span className="stat-num">0{disciplines}</span>
                <span className="stat-label">Creative disciplines</span>
              </div>
              <div className="stat">
                <span className="stat-num">24<span>/</span>7</span>
                <span className="stat-label">Curious mind</span>
              </div>
            </div>
          </div>

          <figure className="hero-figure reveal reveal-delay-3">
            <div className="hero-figure-frame img-reveal" data-parallax="0.05">
              <img
                src={profile.heroImage}
                alt={profile.heroImageAlt}
                loading="eager"
                fetchpriority="high"
                decoding="async"
                width="1600"
                height="2000"
              />
            </div>
            <span className="hero-badge" aria-hidden="true">DKV<br />Studio</span>
            <figcaption className="hero-figure-caption">
              <span>{profile.heroImageCaption}</span>
              <span>Fig. 01</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, g) => (
            [
              'Graphic Design','Typography','Branding','Editorial','Photography','Visual Identity'
            ].map((item, i) => (
              <span key={`${g}-${i}`} className="marquee-item">
                <span className="marquee-text">{item}</span>
                <span className="marquee-star">*</span>
              </span>
            ))
          ))}
        </div>
      </div>
    </section>
  )
}
