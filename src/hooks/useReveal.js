import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const revealAll = (els) => {
      els.forEach((el) => el.classList.add('is-visible'))
    }

    const io = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                io.unobserve(entry.target)
              }
            })
          },
          { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        )

    const scan = () => {
      const els = Array.from(document.querySelectorAll('.reveal:not(.is-visible), .clip-reveal:not(.is-visible)'))
      if (!els.length) return
      if (reduced) { revealAll(els); return }
      els.forEach((el) => io.observe(el))
    }

    scan()

    // Pick up nodes added by filter changes / route-like state.
    const mo = new MutationObserver((mutations) => {
      let added = false
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length) { added = true; break }
      }
      if (added) scan()
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      if (io) io.disconnect()
    }
  }, [])
}
