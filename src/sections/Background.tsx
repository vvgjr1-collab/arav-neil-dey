import { Lines, Stage } from '../components/motion'
import { Reveal } from '../components/ui'
import { education, leadership, skills } from '../content'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-ink">
      <div className="frame py-16 lg:py-28">
        <Stage>
          <h2 id="education-title" className="type-display"><Lines lines={['Education']} /></h2>
        </Stage>
        <div className="mt-10 lg:mt-16">
          {education.map((e) => (
            <Reveal key={e.school}>
              <article className="grid-12 gap-y-6 border-t border-line py-9 lg:py-12">
                <div className="col-span-12 text-muted lg:col-span-3">
                  <p>{e.dates}</p>
                  <p>{e.place}</p>
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <h3 className="type-title">{e.school}</h3>
                  <p className="mt-4 text-lg">{e.degree}</p>
                  <p className="mt-1 text-lg text-accent">{e.award}</p>
                </div>
                {e.courses.length > 0 && (
                  <dl className="col-span-12 space-y-6 lg:col-span-5">
                    {e.courses.map((c) => (
                      <div key={c.group}>
                        <dt className="font-medium">{c.group}</dt>
                        <dd className="type-body mt-1 text-ink/80">{c.items}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="border-t border-ink">
      <div className="frame py-16 lg:py-28">
        <Stage>
          <h2 id="skills-title" className="type-display">
            <span className="sr-only">Skills: </span>
            <Lines lines={['Understanding people.', 'Building brands.']} />
          </h2>
        </Stage>
        <div className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-[2fr_1fr_1fr]">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.06} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <h3 className="border-t border-ink pt-3 font-medium text-accent">{s.group}</h3>
              <ul
                className={`mt-5 text-[clamp(1.25rem,1.7vw,1.65rem)] leading-[1.2] tracking-[-0.02em] ${
                  i === 0 ? 'gap-x-7 sm:columns-2' : ''
                }`}
              >
                {s.items.map((item) => (
                  <li key={item} className="break-inside-avoid pb-3">{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Leadership() {
  return (
    <section aria-labelledby="leadership-title" className="border-t border-ink">
      <div className="frame py-16 lg:py-28">
        <Reveal>
          <h2 id="leadership-title" className="type-title">Leadership and achievements</h2>
        </Reveal>
        <ul className="mt-10 border-b border-line lg:mt-14">
          {leadership.map((l) => (
            <li key={l.title} className="group border-t border-line">
              <Reveal className="grid-12 items-baseline gap-y-2 py-6">
                <p className="type-title col-span-12 transition-colors duration-300 group-hover:text-accent lg:col-span-5">{l.mark}</p>
                <h3 className="col-span-12 text-lg font-medium lg:col-span-3">{l.title}</h3>
                <p className="type-body col-span-12 text-ink/80 lg:col-span-4">{l.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
