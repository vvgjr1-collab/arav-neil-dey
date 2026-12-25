import { useEffect, useRef } from 'react'
import { ReadingProgress } from '../components/motion'
import { Arrow, Bars, PdfLink, Reveal } from '../components/ui'
import type { CaseStudy, Project } from '../content'

/** Reusable case-study template, driven entirely by `caseStudy` in content.ts. */
export function CasePage({ project, study, next }: { project: Project; study: CaseStudy; next?: Project }) {
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
  }, [project.slug])

  return (
    <article className="frame pb-20 pt-7 lg:pb-32 lg:pt-9">
      <ReadingProgress />
      <a href={`#project-${project.slug}`} className="inline-flex min-h-11 items-center gap-2.5 font-medium">
        <Arrow to="left" />
        <span className="link-line">Selected work</span>
      </a>

      <p className="mt-10 text-muted lg:mt-16">
        <span className="font-medium text-ink">{project.title}</span> · {project.category}
      </p>
      <h1 ref={title} tabIndex={-1} className="type-display mt-6 max-w-[16ch] outline-none">{study.headline}</h1>

      <div className="grid-12 mt-12 gap-y-10 lg:mt-20">
        <div className="col-span-12 lg:col-span-7">
          <p className="type-lead drop-cap">{study.intro}</p>
          {project.document && <PdfLink {...project.document} className="mt-7 text-lg" />}
        </div>
        <ul className="col-span-12 border-t border-ink lg:col-span-4 lg:col-start-9">
          {project.scope.map((s) => (
            <li key={s} className="border-b border-line py-2.5">{s}</li>
          ))}
        </ul>
      </div>

      {study.cover && (
        <Reveal className="mt-14 lg:mt-20">
          <img {...study.cover} className="w-full" />
        </Reveal>
      )}
      {study.palette && (
        <ul aria-label="Brand colours" className="grid grid-cols-3">
          {study.palette.map((c) => (
            <li key={c.name} className={`type-label flex h-24 items-end p-3 lg:h-32 lg:p-4 ${c.light ? 'text-sheet' : ''}`} style={{ background: c.hex }}>
              {c.name}
            </li>
          ))}
        </ul>
      )}

      {study.chart && (
        <Reveal className="mt-16 lg:mt-28">
          <figure className="grid-12 gap-y-8 border-t border-ink pt-6">
            <figcaption className="col-span-12 lg:col-span-4">
              <h2 className="type-title">{study.chart.title}</h2>
              <p className="mt-4 max-w-[26rem] text-muted">{study.chart.note}</p>
            </figcaption>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <Bars
                rows={study.chart.rows}
                unit={study.chart.unit}
                max={study.chart.unit === '%' ? 100 : Math.max(...study.chart.rows.map((r) => r.value))}
              />
            </div>
          </figure>
        </Reveal>
      )}

      <div className="mt-16 lg:mt-28">
        {study.sections.map((s) => (
          <Reveal key={s.title}>
            <section className="grid-12 gap-y-4 border-t border-line py-9 lg:py-12">
              <h2 className="type-title col-span-12 lg:col-span-5">{s.title}</h2>
              <div className="type-body col-span-12 max-w-[42rem] space-y-4 lg:col-span-7 lg:col-start-6">
                {s.body.map((b) => <p key={b}>{b}</p>)}
                {s.list && (
                  <ul>
                    {s.list.map((l) => (
                      <li key={l} className="border-t border-line py-3.5 first:border-0 first:pt-0">{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      {study.images && (
        <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:gap-7">
          {study.images.map(({ caption, half, ...img }) => (
            <figure key={img.src} className={half ? '' : 'sm:col-span-2'}>
              <img {...img} loading="lazy" className={`w-full ${half ? 'sm:aspect-[1.08] sm:object-cover' : ''}`} />
              {caption && <figcaption className="type-label mt-3 text-muted">{caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <p className="type-label max-w-[44rem] border-t border-line pt-5 text-muted">{study.credit}</p>

      {next && (
        <a href={`#case-${next.slug}`} className="group mt-20 block border-t border-ink pt-5 lg:mt-28">
          <span className="text-muted">Next case study</span>
          <span className="type-display mt-5 flex items-center gap-5 transition-colors duration-300 group-hover:text-accent">
            {next.title}
            <Arrow className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
        </a>
      )}
    </article>
  )
}
