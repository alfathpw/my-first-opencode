import { projects } from '../data/content'

export default function Featured({ onOpen }) {
  const featured = projects.filter((p) => p.featured)

  const handleAll = (e) => {
    e.preventDefault()
    const el = document.getElementById('works')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.pushState(null, '', '#works')
    } else {
      window.location.hash = '#works'
    }
  }

  return (
    <section className="section featured" id="featured" aria-label="Featured projects">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-header__left reveal">
            <span className="section-index">02 / Selected</span>
            <h2 className="section-heading">
              <span className="line">Featured</span>
              <span className="line"><em>works.</em></span>
            </h2>
          </div>
          <div className="section-header__right reveal reveal-delay-1">
            <p className="section-note">
              A small selection of projects exploring type, image, and visual systems.
            </p>
          </div>
        </div>

        <div className="featured-list">
          {featured.map((p, i) => (
            <a
              key={p.id}
              className="featured-item"
              href={`#project-${p.id}`}
              onClick={(e) => { e.preventDefault(); onOpen(p.id) }}
            >
              <div className="featured-index reveal">
                <span>{p.index}</span>
              </div>
              <div className="featured-media reveal reveal--slide-left">
                <img src={p.cover} alt={p.coverAlt} loading="lazy" decoding="async" width="1400" height="1750" />
              </div>
              <div className="featured-body">
                <p className="featured-meta reveal reveal--slide-right reveal-delay-1">
                  <span>{p.category}</span>
                  <span className="dot" aria-hidden="true">/</span>
                  <span>{p.year}</span>
                </p>
                <h3 className="featured-title reveal reveal--slide-right reveal-delay-2">
                  {p.title.split(' ').map((word, wi) => (
                    <span className="line" key={wi}>{word}</span>
                  ))}
                </h3>
                <p className="featured-desc reveal reveal--slide-right reveal-delay-3">{p.overview}</p>
                <span className="featured-cta reveal reveal--slide-right reveal-delay-4">
                  <span>View project</span>
                  <span className="arrow" aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="featured-footer reveal">
          <a className="inline-link" href="#works" onClick={handleAll}>
            <span>All projects</span>
            <span className="arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
