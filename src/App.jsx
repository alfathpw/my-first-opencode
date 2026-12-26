import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Featured from './components/Featured'
import About from './components/About'
import Works from './components/Works'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import CategoryPage from './components/CategoryPage'
import Marquee from './components/Marquee'
import CustomCursor from './components/CustomCursor'
import { useReveal } from './hooks/useReveal'
import { useMotion } from './hooks/useMotion'
import { categories, categorySlug, projects, profile, site } from './data/content'

const detailCategories = categories.filter((c) => c !== 'All')
const categoryFromSlug = (slug) => detailCategories.find((c) => categorySlug(c) === slug) || null

function parseRoute() {
  const hash = window.location.hash || ''
  const project = hash.match(/^#project-(.+)$/)
  if (project && projects.some((p) => p.id === project[1])) {
    return { type: 'project', value: project[1] }
  }
  const category = hash.match(/^#category-(.+)$/)
  if (category) {
    const name = categoryFromSlug(category[1])
    if (name) return { type: 'category', value: name }
  }
  return { type: 'home', value: null }
}

const EXIT_MS = 280

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [wipe, setWipe] = useState(false)
  const mainRef = useRef(null)
  const exitTimer = useRef(null)
  const wipeTimer = useRef(null)

  useReveal()
  useMotion()

  useEffect(() => {
    const onHash = () => {
      clearTimeout(exitTimer.current)
      mainRef.current?.classList.remove('is-leaving')
      setRoute((prev) => {
        const next = parseRoute()
        return prev.type === next.type && prev.value === next.value ? prev : next
      })
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onHash)
      clearTimeout(exitTimer.current)
      clearTimeout(wipeTimer.current)
    }
  }, [])

  // Smooth entrance on every route change (clicks, back/forward, direct links).
  useEffect(() => {
    const main = mainRef.current
    if (!main) return
    main.classList.remove('is-leaving', 'page-enter')
    void main.offsetWidth
    main.classList.add('page-enter')
    const t = setTimeout(() => main.classList.remove('page-enter'), 560)
    return () => clearTimeout(t)
  }, [route])

  const withExit = useCallback((commit) => {
    const main = mainRef.current
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commit()
      return
    }
    clearTimeout(exitTimer.current)
    clearTimeout(wipeTimer.current)
    setWipe(false)
    void document.body.offsetWidth
    setWipe(true)
    main.classList.add('is-leaving')
    exitTimer.current = setTimeout(() => {
      main.classList.remove('is-leaving')
      commit()
    }, EXIT_MS)
    wipeTimer.current = setTimeout(() => setWipe(false), 700)
  }, [])

  // Direct links / refresh: land at top of the detail page.
  useEffect(() => {
    if (route.type !== 'home') window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  // When navigating to a section hash (e.g. #works) from a detail page, scroll after home renders.
  useEffect(() => {
    if (route.type !== 'home') return
    const hash = window.location.hash || ''
    if (!hash) return
    const id = hash.replace('#', '')
    const scroll = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    requestAnimationFrame(() => requestAnimationFrame(scroll))
  }, [route])

  useEffect(() => {
    if (route.type === 'category') return // CategoryPage sets its own title/description
    const current = projects.find((p) => p.id === route.value)
    document.title = current ? `${current.title} — ${profile.name}` : site.title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', current ? current.overview : site.description)
  }, [route])

  const navigateTo = useCallback((hash) => {
    if (window.location.hash === hash) return
    withExit(() => { window.location.hash = hash })
  }, [withExit])

  const openProject = useCallback((id) => {
    if (!projects.some((p) => p.id === id)) return
    navigateTo(`#project-${id}`)
  }, [navigateTo])

  const openCategory = useCallback((slugOrName) => {
    const name = categoryFromSlug(slugOrName) || (detailCategories.includes(slugOrName) ? slugOrName : null)
    if (name) navigateTo(`#category-${categorySlug(name)}`)
  }, [navigateTo])

  const detailNavigate = useCallback((target) => {
    if (typeof target !== 'string') return
    if (target.startsWith('category:')) openCategory(target.slice(9))
    else openProject(target)
  }, [openCategory, openProject])

  const closeDetail = useCallback(() => {
    withExit(() => {
      history.pushState(null, '', '#works')
      setRoute({ type: 'home', value: null })
      window.dispatchEvent(new Event('hashchange'))
      requestAnimationFrame(() => {
        const works = document.getElementById('works')
        if (works) works.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
  }, [withExit])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <CustomCursor />
      <div className={`route-wipe ${wipe ? 'is-active' : ''}`} aria-hidden="true" />
      <Header />
      <main id="main" ref={mainRef}>
        {route.type === 'project' ? (
          <ProjectPage
            projectId={route.value}
            onClose={closeDetail}
            onNavigate={detailNavigate}
          />
        ) : route.type === 'category' ? (
          <CategoryPage
            category={route.value}
            onClose={closeDetail}
            onNavigate={detailNavigate}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Marquee
              tone="lime"
              items={['Type as image', 'Form follows feeling', 'Visual systems', 'Design with intent', 'Color is a voice']}
            />
            <Featured onOpen={openProject} />
            <Works onOpenCategory={openCategory} />
            <Marquee
              tone="coral"
              reverse
              items={['Poster experiments', 'Identity in motion', 'Editorial rhythm', 'Nirmana studies', 'Every frame matters']}
            />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
