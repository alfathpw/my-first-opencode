import { useMemo, useState } from 'react'
import { categories, projects } from '../data/content'

export default function Works({ onOpen }) {
  const [active, setActive] = useState('All')

  const filtered = useMemo(() => {
    if (active === 'All') return projects
    return projects.filter((p) => p.category === active)
  }, [active])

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

        <div className="works-filter reveal" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${active === cat ? 'is-active' : ''}`}
              aria-pressed={active === cat}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="works-grid">
          {filtered.map((p, i) => (
            <article className={`project-card reveal reveal-delay-${(i % 3) + 1}`} key={p.id}>
              <a
                className="project-card__link"
                href={`#project-${p.id}`}
                onClick={(e) => { e.preventDefault(); onOpen(p.id) }}
                aria-label={`Open project: ${p.title}`}
              >
                <div className="project-card__media">
                  <img src={p.cover} alt={p.coverAlt} loading="lazy" decoding="async" width="1400" height="1750" />
                </div>
                <div className="project-card__meta">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__format">{p.format}</p>
              </a>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="works-empty">No projects in this category yet.</p>
        )}
      </div>
    </section>
  )
}
