import { categories, categorySlug, projects } from '../data/content'

function onCardMove(e) {
  if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width
  const y = (e.clientY - rect.top) / rect.height
  card.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`)
  card.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`)
  const media = card.querySelector('.project-card__media')
  if (media) {
    media.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    media.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
  }
}

function onCardLeave(e) {
  const card = e.currentTarget
  card.style.setProperty('--rx', '0deg')
  card.style.setProperty('--ry', '0deg')
}

export default function Works({ onOpenCategory }) {
  return (
    <section className="section works" id="works" aria-label="Selected works">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-header__left reveal">
            <span className="section-index">03 / Archive</span>
            <h2 className="section-heading">
              <span className="line">Selected</span>
              <span className="line"><em>works.</em></span>
            </h2>
          </div>
          <div className="section-header__right reveal reveal-delay-1">
            <p className="section-note">
              Graphic design, typography, branding, photography, and visual experiments.
            </p>
          </div>
        </div>

        <div className="works-filter reveal" role="navigation" aria-label="Browse works by category">
          <button type="button" className="filter-btn is-active" data-magnetic aria-current="page">
            All
          </button>
          {categories.filter((c) => c !== 'All').map((cat) => (
            <a
              key={cat}
              className="filter-btn"
              data-magnetic
              href={`#category-${categorySlug(cat)}`}
              onClick={(e) => { e.preventDefault(); onOpenCategory(cat) }}
            >
              {cat}
            </a>
          ))}
        </div>

        <div className="works-grid">
          {projects.map((p, i) => (
            <article className={`project-card reveal reveal-delay-${(i % 3) + 1}`} key={p.id}>
              <a
                className="project-card__link"
                href={`#category-${categorySlug(p.category)}`}
                onPointerMove={onCardMove}
                onPointerLeave={onCardLeave}
                onClick={(e) => { e.preventDefault(); onOpenCategory(p.category) }}
                aria-label={`Open ${p.category} collection — ${p.title}`}
              >
                <div className="project-card__media">
                  <img src={p.cover} alt={p.coverAlt} loading="lazy" decoding="async" width="1400" height="1750" />
                  <span className="card-tag" aria-hidden="true">{p.category}</span>
                </div>
                <div className="project-card__meta">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__format">{p.format}</p>
                <span className="project-card__cta">View category &rarr;</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
