import { useEffect } from 'react'
import { projects } from '../data/content'

export default function ProjectPage({ projectId, onClose, onNavigate }) {
  const index = projects.findIndex((p) => p.id === projectId)
  const project = projects[index]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [projectId])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!project) return null
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="project-page" aria-label={project.title}>
      <div className="project-page-inner">
        <div className="project-page-top">
          <button type="button" className="back-link" onClick={onClose}>
            <span aria-hidden="true">&larr;</span> Back to works
          </button>
          <span className="meta-line">{project.index} / {String(projects.length).padStart(2, '0')}</span>
        </div>

        <div className="modal-hero">
          <p className="modal-meta">
            <span>{project.index}</span>
            <span className="dot" aria-hidden="true">/</span>
            <span>{project.category}</span>
            <span className="dot" aria-hidden="true">/</span>
            <span>{project.year}</span>
            <span className="dot" aria-hidden="true">/</span>
            <span>{project.format}</span>
          </p>
          <h1 className="modal-title">{project.title}</h1>
          <p className="modal-overview">{project.overview}</p>
        </div>

        <div className="modal-cover">
          <img src={project.cover} alt={project.coverAlt} decoding="async" fetchPriority="high" width="1600" height="1000" />
        </div>

        <div className="modal-body-grid">
          <div className="modal-block">
            <span className="block-label">Creative concept</span>
            <p>{project.concept}</p>
          </div>
          <div className="modal-block">
            <span className="block-label">Design process</span>
            <ol className="process-list">
              {project.process.map((step, i) => (
                <li key={i}>
                  <span className="process-num">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="modal-block" style={{ marginBottom: 'clamp(28px, 3.5vw, 48px)' }}>
          <span className="block-label">Visual exploration</span>
          <p style={{ maxWidth: '760px' }}>{project.exploration}</p>
        </div>

        <div className="modal-outcome">
          <div className="modal-outcome-label">
            <h2 className="modal-outcome-title">Final artwork</h2>
            <span className="meta-line">Selected visuals</span>
          </div>
          <div className="modal-gallery">
            {project.outcome.map((src, i) => (
              <figure key={src + i}>
                <div className="gallery-img">
                  <img
                    src={src}
                    alt={(project.outcomeAlt && project.outcomeAlt[i]) || `${project.title} visual ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    width="1600"
                    height="2000"
                  />
                </div>
                <figcaption>{(project.outcomeAlt && project.outcomeAlt[i]) || `${project.title} — visual ${i + 1}`}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(prev.id)}>&larr; {prev.title}</button>
          <button type="button" className="modal-nav-btn" onClick={onNavigate.bind(null, next.id)}>{next.title} &rarr;</button>
        </div>
      </div>
    </article>
  )
}
