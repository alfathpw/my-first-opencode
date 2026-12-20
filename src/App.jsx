import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Featured from './components/Featured'
import About from './components/About'
import Works from './components/Works'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import { useReveal } from './hooks/useReveal'
import { projects, profile, site } from './data/content'

function getProjectFromHash() {
  const hash = window.location.hash || ''
  const m = hash.match(/^#project-(.+)$/)
  if (!m) return null
  return projects.some((p) => p.id === m[1]) ? m[1] : null
}

export default function App() {
  const [activeProject, setActiveProject] = useState(() => getProjectFromHash())

  useReveal()

  useEffect(() => {
    const onHash = () => setActiveProject(getProjectFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Direct links / refresh: land at top of the project "page".
  useEffect(() => {
    if (activeProject) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [activeProject])

  // When navigating to a section hash (e.g. #works) from a project page, scroll after home renders.
  useEffect(() => {
    if (activeProject) return
    const hash = window.location.hash || ''
    if (!hash || hash.startsWith('#project-')) return
    const id = hash.replace('#', '')
    const scroll = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    // Double rAF ensures DOM is painted after route switch.
    requestAnimationFrame(() => requestAnimationFrame(scroll))
  }, [activeProject])

  // Keep document title/description in sync for project "pages".
  useEffect(() => {
    const current = projects.find((p) => p.id === activeProject)
    document.title = current
      ? `${current.title} — ${profile.name}`
      : (site.title && site.title !== '[YOUR NAME] — Visual Communication Design' ? site.title : `${profile.name} — Visual Communication Design`)
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', current ? current.overview : site.description)
  }, [activeProject])

  const openProject = useCallback((id) => {
    if (!projects.some((p) => p.id === id)) return
    // Hash gives each project a real, shareable URL (#project-id).
    window.location.hash = `#project-${id}`
  }, [])

  const closeProject = useCallback(() => {
    history.pushState(null, '', '#works')
    setActiveProject(null)
    window.dispatchEvent(new Event('hashchange'))
    requestAnimationFrame(() => {
      const works = document.getElementById('works')
      if (works) works.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [])

  const isProject = Boolean(activeProject)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        {isProject ? (
          <ProjectPage
            projectId={activeProject}
            onClose={closeProject}
            onNavigate={openProject}
          />
        ) : (
          <>
            <Hero />
            <Featured onOpen={openProject} />
            <About />
            <Works onOpen={openProject} />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
