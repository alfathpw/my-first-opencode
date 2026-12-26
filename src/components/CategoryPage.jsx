import { useEffect } from 'react'
import { categories, categoryIntros, categorySlug, projects, profile } from '../data/content'
import KineticText from './KineticText'
import ArtworkGallery from './ArtworkGallery'

const categoryThemes = [
  { bg: '#5B5EF7', ink: '#F7F5F0', accent: '#D7F75B' },
  { bg: '#FF6B5E', ink: '#17172E', accent: '#F7F5F0' },
  { bg: '#17172E', ink: '#F7F5F0', accent: '#B9A7FF' },
  { bg: '#D7F75B', ink: '#17172E', accent: '#5B5EF7' },
  { bg: '#B9A7FF', ink: '#17172E', accent: '#FF6B5E' },
  { bg: '#F7F5F0', ink: '#17172E', accent: '#5B5EF7' },
  { bg: '#5B5EF7', ink: '#F7F5F0', accent: '#FF6B5E' },
]

export default function CategoryPage({ category, onClose, onNavigate }) {
  const list = categories.filter((c) => c !== 'All')
  const index = list.indexOf(category)
  const intro = categoryIntros[category] || '[Add a short category introduction]'
  const items = projects.filter((p) => p.category === category)
  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]
  const theme = categoryThemes[index % categoryThemes.length]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [category])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('.lightbox')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    const current = category
      ? `${category} — ${profile.name}`
      : `${profile.name} — Visual Communication Design`
    document.title = current
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', intro)
  }, [category, intro])

  if (!category) return null

  return (
    <article
      className="category-page"
      aria-label={category}
      style={{ '--category-bg': theme.bg, '--category-ink': theme.ink, '--category-accent': theme.accent }}
    >
      <div className="project-page-inner">
        <div className="project-page-top">
          <button type="button" className="back-link" data-magnetic onClick={onClose}>
            <span aria-hidden="true">&larr;</span> Back to works
          </button>
          <span className="meta-line">{String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
        </div>

        <div className="category-hero modal-hero">
          <span className="section-index reveal">{String(index + 1).padStart(2, '0')} / Category</span>
          <h1 className="modal-title"><KineticText text={category} by="word" start={1} /></h1>
          <p className="modal-overview reveal reveal-delay-2">{intro}</p>
        </div>

        <div className="category-projects">
          {items.map((p) => (
            <section className="category-project" key={p.id} aria-labelledby={`cp-${p.id}`}>
              <div className="category-project__info reveal">
                <p className="modal-meta">
                  <span>{p.category}</span>
                  <span className="dot" aria-hidden="true">/</span>
                  <span>Year: {p.year}</span>
                  <span className="dot" aria-hidden="true">/</span>
                  <span>Tools: {p.tools || '[Add tools used]'}</span>
                </p>
                <h2 className="category-project__title" id={`cp-${p.id}`}>{p.title}</h2>
                <p className="category-project__format">{p.format}</p>
              </div>

              <a
                className="category-project__cover img-reveal clip-reveal"
                href={`#project-${p.id}`}
                onClick={(e) => { e.preventDefault(); onNavigate(p.id) }}
                aria-label={`Open full project: ${p.title}`}
              >
                <img src={p.cover} alt={p.coverAlt} decoding="async" width="1400" height="1750" />
              </a>

              <div className="modal-body-grid category-project__body">
                <div className="modal-block reveal">
                  <span className="block-label">Concept</span>
                  <p>{p.concept}</p>
                </div>
                <div className="modal-block reveal reveal-delay-1">
                  <span className="block-label">Design process</span>
                  <ol className="process-list">
                    {p.process.map((step, i) => (
                      <li key={i}>
                        <span className="process-num">0{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="modal-outcome">
                <div className="modal-outcome-label">
                  <h3 className="modal-outcome-title">Selected visuals</h3>
                  <button
                    type="button"
                    className="modal-nav-btn"
                    onClick={() => onNavigate(p.id)}
                  >
                    View full project &rarr;
                  </button>
                </div>
                <ArtworkGallery images={p.outcome} title={p.title} outcomeAlt={p.outcomeAlt} />
              </div>
            </section>
          ))}

          {items.length === 0 && (
            <p className="works-empty">[Add projects to this category in src/data/content.js]</p>
          )}
        </div>

        <div className="modal-footer reveal">
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(`category:${prev}`)}>
            &larr; {prev}
          </button>
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(`category:${next}`)}>
            {next} &rarr;
          </button>
        </div>
      </div>
    </article>
  )
}
