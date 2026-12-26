import { useEffect } from 'react'

export function useMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const desktopMotion = fine && !reduced && window.innerWidth >= 900
    const progress = document.querySelector('.scroll-progress')
    const ring = document.querySelector('.cursor-ring')
    const dot = document.querySelector('.cursor-dot')
    let scrollQueued = false
    let cursorRaf = null
    let mx = -100, my = -100, rx = -100, ry = -100
    let magneticEl = null

    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progress) {
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        progress.style.setProperty('--progress', p.toFixed(4))
      }
      if (desktopMotion) {
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.06
          const rect = el.getBoundingClientRect()
          const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed
          el.style.setProperty('--parallax', Math.max(-60, Math.min(60, offset)).toFixed(1))
        })
      }
      scrollQueued = false
    }

    const onScroll = () => {
      if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll) }
    }

    const tickCursor = () => {
      rx += (mx - rx) * 0.2
      ry += (my - ry) * 0.2
      if (ring) {
        ring.style.setProperty('--cx', `${rx.toFixed(1)}px`)
        ring.style.setProperty('--cy', `${ry.toFixed(1)}px`)
      }
      if (dot) {
        dot.style.setProperty('--cx', `${mx}px`)
        dot.style.setProperty('--cy', `${my}px`)
      }
      if (Math.abs(mx - rx) > 0.4 || Math.abs(my - ry) > 0.4) {
        cursorRaf = requestAnimationFrame(tickCursor)
      } else {
        cursorRaf = null
      }
    }

    const onPointerMove = (e) => {
      if (!desktopMotion) return
      mx = e.clientX
      my = e.clientY
      if (ring && !cursorRaf) cursorRaf = requestAnimationFrame(tickCursor)
      document.body.classList.toggle('cursor-hover', Boolean(e.target.closest('a, button, [data-magnetic]')))

      const target = e.target.closest('[data-magnetic]')
      if (target !== magneticEl) {
        if (magneticEl) {
          magneticEl.style.setProperty('--mag-x', '0px')
          magneticEl.style.setProperty('--mag-y', '0px')
        }
        magneticEl = target
      }
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect()
        const dx = Math.max(-10, Math.min(10, (e.clientX - rect.left - rect.width / 2) * 0.18))
        const dy = Math.max(-10, Math.min(10, (e.clientY - rect.top - rect.height / 2) * 0.18))
        magneticEl.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
        magneticEl.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
      }
    }

    const onPointerLeave = () => {
      document.body.classList.remove('cursor-hover')
      if (magneticEl) {
        magneticEl.style.setProperty('--mag-x', '0px')
        magneticEl.style.setProperty('--mag-y', '0px')
        magneticEl = null
      }
    }

    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    if (desktopMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('pointerleave', onPointerLeave)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      if (cursorRaf) cancelAnimationFrame(cursorRaf)
      document.body.classList.remove('cursor-hover')
    }
  }, [])
}
