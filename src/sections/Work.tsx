import { useState, type ReactNode } from 'react'
import { CountUp, Lines, Stage } from '../components/motion'
import { Arrow, Bars, PdfLink, Reveal } from '../components/ui'
import { boatAttributes, everpawMonths, projects, tataChannels, type Project } from '../content'

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p])) as Record<Project['slug'], Project>

function Heading({ project, dark = false }: { project: Project; dark?: boolean }) {
  return (
    <div className={`type-label flex flex-wrap justify-between gap-x-8 gap-y-1 border-t pt-3 ${dark ? 'border-sheet/50' : 'border-ink'}`}>
      <span>Project {project.no}</span>
      <span className={dark ? 'text-sheet/75' : 'text-muted'}>{project.category}</span>
    </div>
  )
}

function Scope({ project, dark = false, className = '' }: { project: Project; dark?: boolean; className?: string }) {
  return (
    <ul className={className}>
      {project.scope.map((s) => (
        <li key={s} className={`border-b py-2.5 ${dark ? 'border-sheet/25' : 'border-line'}`}>
          {s}
        </li>
      ))}
    </ul>
  )
}

function ProjectLinks({ project, className = 'mt-8' }: { project: Project; className?: string }) {
  const { caseStudy, document: pdf } = project
  if (!caseStudy && !pdf) return null
  return (
    <div className={`flex flex-wrap items-center gap-x-9 gap-y-2 text-lg ${className}`}>
      {caseStudy && (
        <a href={`#case-${project.slug}`} className="group inline-flex min-h-11 items-center gap-2.5 font-medium">
          <span className="link-line">
            Read the case study<span className="sr-only">: {project.title}</span>
          </span>
          <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {pdf && <PdfLink {...pdf} about={project.title} />}
    </div>
  )
}

function Spread({ slug, className = '', children }: { slug: string; className?: string; children: ReactNode }) {
  return (
    <article id={`project-${slug}`} aria-labelledby={`title-${slug}`} className={className}>
      <div className="frame py-16 lg:py-28">{children}</div>
    </article>
  )
}

/** Ten strokes, eight of them empty: the finding, drawn. */
function Bare() {
  const p = bySlug.bare
  return (
    <Spread slug={p.slug}>
      <Heading project={p} />
      <div className="grid-12 mt-8 gap-y-10 lg:mt-12">
        <Stage className="col-span-12 lg:col-span-7">
          <figure>
            <p className="-ml-[0.03em] pt-[0.06em] font-serif text-[46vw] leading-[0.72] tracking-[-0.05em] text-accent sm:text-[34vw] lg:text-[min(29vw,30rem)]">
              <CountUp to={80} />
              <span className="ml-[0.16em] text-[0.5em] tracking-normal">%</span>
            </p>
            <div aria-hidden="true" className="mt-8 grid h-16 grid-cols-10 gap-2 lg:mt-12 lg:h-24 lg:gap-3">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="border border-accent">
                  <span
                    className={`block size-full bg-accent ${i > 7 ? '' : 'drain'}`}
                    style={{ transitionDelay: `${500 + i * 80}ms` }}
                  />
                </span>
              ))}
            </div>
            <figcaption className="type-title mt-6 max-w-[20ch]">
              of women surveyed felt unrepresented by existing brands.
            </figcaption>
          </figure>
        </Stage>
        <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}>
          <h3 id={`title-${p.slug}`} className="type-display">{p.title}</h3>
          <p className="type-body mt-5">{p.description}</p>
          <Scope project={p} className="mt-7 border-t border-line" />
          <ProjectLinks project={p} />
          <p className="type-label mt-4 text-muted">Academic group project, not affiliated with Durex.</p>
        </Reveal>
      </div>
      <Reveal className="mt-14 lg:mt-20">
        <figure>
          <img src="./work/bare-pack.jpg" alt="BARE boxes in ivory, blush and chocolate on a bedside table" width={1259} height={768} loading="lazy" className="w-full lg:aspect-[2/1] lg:object-cover" />
          <figcaption className="type-body mt-4 text-pretty">A box you don’t have to hide. Quiet enough for a bedside table, and good-looking enough to stay there.</figcaption>
        </figure>
      </Reveal>
    </Spread>
  )
}

function Boat() {
  const p = bySlug.boat
  return (
    <Spread slug={p.slug} className="textured-ink bg-ink text-sheet">
      <Heading project={p} dark />
      <div className="grid-12 mt-8 gap-y-14 lg:mt-12">
        <Reveal className="col-span-12 flex flex-col lg:col-span-5">
          <h3 id={`title-${p.slug}`} className="type-display">{p.title}</h3>
          <p className="type-lead mt-6 max-w-[30rem]">{p.description}</p>
          <Scope project={p} dark className="mt-8 border-t border-sheet/25" />
          <ProjectLinks project={p} />
        </Reveal>
        <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7" delay={0.1}>
          <figure>
            <figcaption>
              <p className="type-title">Sound comes sixth out of seven.</p>
              <p className="mt-3 text-sheet/75">Share of 50 boAt posts that foreground each attribute</p>
            </figcaption>
            <div className="mt-8">
              <Bars rows={boatAttributes} unit="%" max={100} dark />
            </div>
            <p className="mt-8 border-t border-sheet/25 pt-4 text-sheet/75">
              Cohen’s kappa <strong className="font-medium text-sheet">0.878</strong>, with two coders agreeing on 330 of
              350 decisions.
            </p>
          </figure>
        </Reveal>
      </div>
    </Spread>
  )
}

const squareStyle: Record<string, string> = {
  dealers: 'bg-ink',
  pods: 'border-[1.5px] border-ink bg-sheet',
  fleet: 'border-[1.5px] border-accent bg-sage',
}
const squares = tataChannels.flatMap((c) => Array.from({ length: c.squares }, () => c.id))

function Tata() {
  const p = bySlug['tata-ev']
  const [focus, setFocus] = useState<string | null>() // undefined until first hover
  return (
    <Spread slug={p.slug}>
      <Heading project={p} />
      <Reveal className="mt-8 lg:mt-12">
        <div className="grid-12 items-end gap-y-6">
          <h3 id={`title-${p.slug}`} className="type-display col-span-12 lg:col-span-6">{p.title}</h3>
          <p className="type-lead col-span-12 lg:col-span-6">{p.description}</p>
        </div>
      </Reveal>
      <Stage amount={0.25} className="mt-12 lg:mt-16">
        <figure>
          <div aria-hidden="true" className="grid grid-cols-20 gap-[3px] sm:grid-cols-25 sm:gap-1 lg:grid-cols-40 lg:gap-1.5">
            {squares.map((id, i) => (
              <span
                key={i}
                className={`tile aspect-square ${squareStyle[id]} ${focus && focus !== id ? 'opacity-15' : ''}`}
                style={focus !== undefined ? undefined : { transitionDelay: `${i * 5}ms` }}
              />
            ))}
          </div>
          <figcaption className="mt-4 text-muted">
            200,000 cars planned for 2027. Each square is 1,000, rounded, and coloured by sales channel.
          </figcaption>
        </figure>
        <ul className="mt-8 grid gap-x-7 sm:grid-cols-3">
          {tataChannels.map((c) => (
            <li
              key={c.id}
              onPointerEnter={() => setFocus(c.id)}
              onPointerLeave={() => setFocus(null)}
              className="border-t border-ink py-4"
            >
              <p className="type-title">{c.cars.toLocaleString('en-US')}</p>
              <p className="mt-2 flex items-center gap-2.5">
                <span aria-hidden="true" className={`size-3 shrink-0 ${squareStyle[c.id]}`} />
                {c.label}
              </p>
            </li>
          ))}
        </ul>
      </Stage>
      <div className="grid-12 mt-10 gap-y-6">
        <div className="order-2 col-span-12 lg:order-1 lg:col-span-6">
          <ProjectLinks project={p} className="mt-2 lg:mt-0" />
          <p className="type-label mt-4 max-w-[34rem] text-muted">
            Academic group project, not affiliated with Tata Motors. The figures are the plan’s targets, not results.
          </p>
        </div>
        <Scope project={p} className="order-1 col-span-12 border-t border-line lg:order-2 lg:col-span-6" />
      </div>
    </Spread>
  )
}

/** Typographic stand-in for the two brands. Swap in real identity work at launch. */
function GildedPaw() {
  const p = bySlug['gilded-paw']
  return (
    <Spread slug={p.slug} className="textured bg-sheet">
      <Heading project={p} />
      <Reveal className="mt-8 lg:mt-12">
        <h3 id={`title-${p.slug}`} className="grid border border-ink lg:grid-cols-12">
          <span className="flex min-h-44 flex-col textured-ink justify-between bg-accent p-5 text-sheet lg:col-span-4 lg:min-h-[34rem] lg:p-8">
            <span className="type-label">The company</span>
            <span className="text-[clamp(3.2rem,5.5vw,6rem)] font-extrabold leading-[0.84] tracking-[-0.06em]">
              Pawsome
              <br />
              Love
            </span>
          </span>
          <span className="sr-only"> and </span>
          <span className="flex min-h-72 flex-col justify-between p-5 lg:col-span-8 lg:p-8">
            <span className="type-label">Its luxury wing</span>
            <span className="py-10 text-center font-serif text-[clamp(3.8rem,11vw,12rem)] font-light leading-[0.86] tracking-[-0.05em]">
              The Gilded
              <br />
              Paw
            </span>
            <span className="type-label text-right">Premium pet beds</span>
          </span>
        </h3>
        <p className="type-label mt-3 text-muted">Placeholder lettering, not the final identity.</p>
      </Reveal>
      <Reveal className="grid-12 mt-10 gap-y-8 lg:mt-14">
        <p className="type-lead col-span-12 lg:col-span-6">{p.description}</p>
        <Scope project={p} className="col-span-12 border-t border-line lg:col-span-5 lg:col-start-8" />
      </Reveal>
    </Spread>
  )
}

const peak = Math.max(...everpawMonths.map((m) => m.total))

/** Twelve months of forecast policies, with the vets' share picked out. */
function Everpaw() {
  const p = bySlug.everpaw
  return (
    <Spread slug={p.slug} className="textured-ink bg-ink text-sheet">
      <Heading project={p} dark />
      <Reveal className="mt-8 lg:mt-12">
        <div className="grid-12 items-end gap-y-6">
          <h3 id={`title-${p.slug}`} className="type-display col-span-12 lg:col-span-6">{p.title}</h3>
          <p className="type-lead col-span-12 lg:col-span-6">{p.description}</p>
        </div>
      </Reveal>
      <Stage className="mt-14 lg:mt-20">
        <figure>
          <figcaption className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <p className="type-title max-w-[22ch]">Vets would bring in nearly half of the first year’s policies.</p>
            <p className="flex flex-wrap gap-x-6 gap-y-1">
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-3 bg-sage" />
                Vet clinics
              </span>
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-3 bg-sheet" />
                All other channels
              </span>
            </p>
          </figcaption>
          <div
            role="img"
            aria-label="Forecast new policies a month, rising from 58 in April 2027 to 2,202 in March 2028. Vet clinics account for 5,768 of 12,797 over the year."
            className="mt-10 grid h-64 grid-cols-12 items-end gap-1 sm:gap-2 lg:h-96 lg:gap-3"
          >
            {everpawMonths.map((m, i) => (
              <div key={m.month} className="flex h-full flex-col justify-end">
                {(i === 0 || i === everpawMonths.length - 1) && (
                  <span style={{ transitionDelay: `${i * 60 + 500}ms` }} className={`late mb-2 font-medium ${i ? "self-end" : "self-start"} sm:self-center`}>{m.total.toLocaleString('en-US')}</span>
                )}
                <span
                  className="grow-up flex flex-col"
                  style={{ height: `${(m.total / peak) * 88}%`, transitionDelay: `${i * 60}ms` }}
                >
                  <span className="shrink-0 bg-sheet" style={{ height: `${(1 - m.clinics / m.total) * 100}%` }} />
                  <span className="flex-1 bg-sage" />
                </span>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="type-label mt-3 grid grid-cols-12 gap-1 border-t border-sheet/50 pt-2.5 text-center text-sheet/75 sm:gap-2 lg:gap-3">
            {everpawMonths.map((m) => (
              <span key={m.month}>
                <span className="sm:hidden">{m.month[0]}</span>
                <span className="hidden sm:inline">{m.month.slice(0, 3)}</span>
              </span>
            ))}
          </div>
          <p className="mt-5 text-sheet/75">Forecast new policies a month, April 2027 to March 2028</p>
        </figure>
      </Stage>
      <div className="grid-12 mt-10 gap-y-6">
        <div className="order-2 col-span-12 lg:order-1 lg:col-span-6">
          <ProjectLinks project={p} className="mt-2 lg:mt-0" />
          <p className="type-label mt-4 max-w-[34rem] text-sheet/75">
            Individual academic project. Everpaw is a fictional brand, and the figures are forecasts.
          </p>
        </div>
        <Scope project={p} dark className="order-1 col-span-12 border-t border-sheet/25 lg:order-2 lg:col-span-6" />
      </div>
    </Spread>
  )
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-ink">
      <div className="frame pb-4 pt-16 lg:pt-28">
        <Stage>
          <h2 id="work-title" className="type-display"><Lines lines={['Selected work']} /></h2>
          <p className="type-lead mt-6 max-w-[34rem]">
            A challenger brand, a year of someone else’s advertising, a sales plan for 200,000 cars, an insurer for
            pets, and a company of my own.
          </p>
        </Stage>
      </div>
      <Bare />
      <Boat />
      <Tata />
      <Everpaw />
      <GildedPaw />
    </section>
  )
}
