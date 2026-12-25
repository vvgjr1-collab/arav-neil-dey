import { Fragment } from 'react'
import { Portrait } from '../components/Portrait'
import { Availability } from '../components/Header'
import { Arrow } from '../components/ui'
import { FolderStrip } from '../components/FolderStrip'
import { person } from '../content'

/** Laid out as a magazine cover: nameplate, dateline, cover story, project files. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="frame pb-10 lg:pb-14">
      <div className="@container overflow-clip">
        <p id="nameplate" className="type-nameplate whitespace-nowrap pb-[0.13em] pt-[0.2em] text-center">
          {person.name.split(' ').map((word, i) => (
            <Fragment key={word}>
              {i > 0 && ' '}
              <span className="enter-rise" style={{ animationDelay: `${i * 90}ms` }}>
                {word}
              </span>
            </Fragment>
          ))}
        </p>
      </div>

      <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-y border-ink py-2.5 text-xs font-medium uppercase tracking-[0.04em]">
        <p>
          {person.location} · {person.role}
        </p>
        <Availability className="lg:hidden" />
        <p className="hidden sm:block">Graduating May 2027</p>
      </div>

      <div className="grid-12 mt-6 gap-y-10 lg:mt-7">
        <div className="col-span-12 flex flex-col md:order-2 md:col-span-5">
          <Portrait className="enter-unveil aspect-[4/5] md:aspect-auto md:h-full md:min-h-[26rem] lg:min-h-[clamp(28rem,calc(100svh-24vw),46rem)]" />
        </div>

        <div className="col-span-12 flex flex-col justify-between gap-10 md:col-span-7 md:pr-[3vw]">
          <h1 id="hero-title" className="enter-fade type-hero">
            Studied how nations win people over. <span className="block">Now applying it to brands.</span>
          </h1>
          <div>
            <p className="type-lead max-w-[36rem]">
              I’m Arav, an International Studies student with a background in marketing, consumer research and brand
              strategy. I enjoy understanding what makes people connect with ideas, products and businesses.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#work"
                className="group inline-flex min-h-12 items-center gap-3 bg-ink px-5 font-medium text-sheet transition-colors duration-300 hover:bg-accent"
              >
                Explore my work
                <Arrow to="down" className="transition-transform duration-300 group-hover:translate-y-1" />
              </a>
              <a href="#contact" className="group inline-flex min-h-12 items-center gap-2.5 font-medium">
                <span className="link-line">Get in touch</span>
                <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <FolderStrip />
    </section>
  )
}
