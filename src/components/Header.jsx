import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact', contact: true },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [indicator, setIndicator] = useState({ x: 0, w: 0, ready: false })
  const navRef = useRef(null)
  const linkRefs = useRef({})
  const lockUntil = useRef(0)
  const [active, setActive] = useActiveSection(lockUntil)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 880) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current
      const link = linkRefs.current[active]
      if (!nav || !link || window.innerWidth <= 880) {
        setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev))
        return
      }
      const lr = nav.getBoundingClientRect()
      const ar = link.getBoundingClientRect()
      const pad = 14
      setIndicator({
        x: Math.round(ar.left - lr.left + pad),
        w: Math.round(Math.max(0, ar.width - pad * 2)),
        ready: true,
      })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready?.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active, open])

  const goTo = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setOpen(false)
    if (el) {
      lockUntil.current = performance.now() + 700
      setActive(id)
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      history.pushState(null, '', href)
      window.dispatchEvent(new Event('hashchange'))
    } else {
      // From a project page: switch route; App scrolls to hash after home mounts.
      window.location.hash = href
    }
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Go to top" onClick={(e) => goTo(e, '#home')}>
          <span className="brand-mark" aria-hidden="true">*</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="main-nav"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-line" />
          <span className="menu-line" />
        </button>

        <nav id="main-nav" ref={navRef} className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => {
              const id = item.href.replace('#', '')
              const isActive = active === id
              return (
                <li key={item.href}>
                  <a
                    ref={(el) => { linkRefs.current[id] = el }}
                    className={`nav-link ${item.contact ? 'nav-link--contact' : ''} ${isActive ? 'is-active' : ''}`}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => goTo(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <span
            className="nav-indicator"
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.x}px)`,
              width: `${indicator.w}px`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
        </nav>
      </div>
    </header>
  )
}
