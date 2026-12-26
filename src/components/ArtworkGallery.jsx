import { useCallback, useEffect, useRef, useState } from 'react'
import { artworkAlt } from '../data/content'

const tileLayout = ['featured', 'standard', 'third', 'third', 'third', 'featured', 'standard', 'wide']

export default function ArtworkGallery({ images = [], title = '', outcomeAlt = [], className = '' }) {
  const [active, setActive] = useState(null)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef(null)
  const lastTrigger = useRef(null)
  const closeButton = useRef(null)
  const touchStart = useRef(null)

  const close = useCallback(() => {
    setClosing(true)
    clearTimeout(closeTimer.current)
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220
    closeTimer.current = setTimeout(() => {
      setActive(null)
      setClosing(false)
      if (lastTrigger.current) lastTrigger.current.focus()
    }, delay)
  }, [])

  const step = useCallback((delta) => {
    setActive((i) => (i === null ? i : (i + delta + images.length) % images.length))
  }, [images.length])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (active === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (closeButton.current) closeButton.current.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close() }
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        const focusables = Array.from(document.querySelectorAll('.lightbox button'))
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close, step])

  if (!images.length) return null

  const altFor = (i) => outcomeAlt[i] || artworkAlt(title, i)
  const captionFor = (i) => {
    const alt = altFor(i)
    return /placeholder/i.test(alt)
      ? `${String(i + 1).padStart(2, '0')} / Placeholder — replace with your artwork`
      : alt
  }

  return (
    <>
      <div className={`artwork-gallery ${className}`}>
        {images.map((src, i) => {
          const layout = tileLayout[i % tileLayout.length]
          const alt = altFor(i)
          const delay = `${(i % 3) * 90}ms`
          return (
            <figure
              key={src + i}
              className={`artwork-tile artwork-tile--${layout} reveal`}
              style={{ transitionDelay: delay }}
            >
              <button
                type="button"
                className="artwork-tile__button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget
                  setClosing(false)
                  setActive(i)
                }}
                aria-label={`Enlarge image ${i + 1} of ${images.length}: ${alt}`}
              >
                <div className="artwork-tile__media clip-reveal" style={{ transitionDelay: delay }}>
                  <img src={src} alt={alt} loading="lazy" decoding="async" width="1200" height="1500" />
                  <span className="artwork-tile__index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="artwork-tile__zoom" aria-hidden="true">↗</span>
                </div>
              </button>
              <figcaption className="artwork-tile__caption">{captionFor(i)}</figcaption>
            </figure>
          )
        })}
      </div>

      {active !== null && (
        <div
          className={`lightbox ${closing ? 'is-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image preview`}
          onClick={(e) => { if (e.target === e.currentTarget) close() }}
          onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
          onTouchEnd={(e) => {
            if (!touchStart.current) return
            const dx = e.changedTouches[0].clientX - touchStart.current.x
            const dy = e.changedTouches[0].clientY - touchStart.current.y
            touchStart.current = null
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
          }}
        >
          <div className="lightbox__bar">
            <span className="lightbox__count">
              {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              ref={closeButton}
              className="lightbox__close"
              onClick={close}
              aria-label="Close image preview"
            >
              ×
            </button>
          </div>
          <div className="lightbox__stage" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() => step(-1)}
              aria-label="Previous image"
            >
              &larr;
            </button>
            <figure className="lightbox__figure">
              <div className="lightbox__frame">
                <img key={active} src={images[active]} alt={altFor(active)} decoding="async" />
              </div>
              <figcaption>{altFor(active)}</figcaption>
            </figure>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => step(1)}
              aria-label="Next image"
            >
              &rarr;
            </button>
          </div>
        </div>
      )}
    </>
  )
}
