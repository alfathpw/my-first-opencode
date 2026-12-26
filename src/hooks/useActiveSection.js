import { useEffect, useState } from 'react'

const SECTION_NAV = {
  home: 'home',
  about: 'about',
  featured: 'works',
  works: 'works',
  skills: 'skills',
  contact: 'contact',
}
const VALID = new Set(Object.values(SECTION_NAV))

function hashNav() {
  const raw = (window.location.hash || '').replace('#', '')
  if (raw.startsWith('project-') || raw.startsWith('category-')) return 'works'
  return VALID.has(raw) ? raw : 'home'
}

export function useActiveSection(lockRef) {
  const [active, setActive] = useState(hashNav)

  useEffect(() => {
    const onHash = () => setActive(hashNav())
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onHash)

    const visible = new Map()
    const observed = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRect.height)
          else visible.delete(entry.target.id)
        })
        if (lockRef && lockRef.current > performance.now()) return
        let best = null
        let bestHeight = 0
        visible.forEach((height, id) => {
          if (height > bestHeight) {
            bestHeight = height
            best = SECTION_NAV[id]
          }
        })
        if (best) setActive(best)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    )

    const scan = () => {
      observed.forEach((el) => io.unobserve(el))
      observed.clear()
      visible.clear()
      Object.keys(SECTION_NAV).forEach((id) => {
        const el = document.getElementById(id)
        if (el) {
          io.observe(el)
          observed.add(el)
        }
      })
    }

    scan()

    const main = document.getElementById('main')
    const mo = new MutationObserver(scan)
    if (main) mo.observe(main, { childList: true })

    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onHash)
      mo.disconnect()
      io.disconnect()
    }
  }, [lockRef])

  return [active, setActive]
}
