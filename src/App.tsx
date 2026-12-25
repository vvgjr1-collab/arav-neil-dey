import { useEffect, useRef } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Header } from './components/Header'
import { person, projects } from './content'
import { useHash } from './lib/hooks'
import { About } from './sections/About'
import { Education, Leadership, Skills } from './sections/Background'
import { CasePage } from './sections/CasePage'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Work } from './sections/Work'

const studies = projects.filter((p) => p.caseStudy)
const HOME_TITLE = `${person.name} | ${person.role}, Mumbai`

export function App() {
  // "#case-<slug>" opens a case study; any other hash is a section on the home page.
  const hash = useHash()
  const index = studies.findIndex((p) => hash === `case-${p.slug}`)
  const project = studies[index]
  const cameFromCase = useRef(false)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = project ? `${project.title} | ${person.name}` : HOME_TITLE
  }, [project])

  // Returning from a case study, the target section has only just rendered.
  useEffect(() => {
    if (project) {
      cameFromCase.current = true
    } else if (cameFromCase.current) {
      cameFromCase.current = false
      const target = document.getElementById(hash)
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [project, hash])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div id="top">
          <a
            href="#main"
            onClick={(e) => {
              // Move focus without touching the hash, which decides the current view.
              e.preventDefault()
              main.current?.focus()
            }}
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sheet">
            Skip to content
          </a>
          <Header onHome={!project} />
          <main id="main" ref={main} tabIndex={-1} className="outline-none">
            {project?.caseStudy ? (
              <CasePage project={project} study={project.caseStudy} next={studies[(index + 1) % studies.length]} />
            ) : (
              <>
                <Hero />
                <About />
                <Experience />
                <Work />
                <Education />
                <Skills />
                <Leadership />
              </>
            )}
          </main>
          <Contact />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
