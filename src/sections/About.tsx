import { InkedQuote, Lines, Stage } from '../components/motion'
import { Shadow } from '../components/Shadow'
import { Reveal } from '../components/ui'
import { facts, shadows, translations } from '../content'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-ink">
      <div className="frame py-16 lg:py-28">
        <Stage>
          <h2 id="about-title" className="type-display">
            <Lines lines={['Curiosity about people.', 'Clarity about brands.']} />
          </h2>
        </Stage>

        <div className="grid-12 mt-10 gap-y-14 lg:mt-16">
          <Reveal className="col-span-12 lg:col-span-8 lg:pr-8">
            <p className="type-lead max-w-[46rem]">
              Nations and brands win people over in the same way: through trust. I have looked for how it is earned in
              customer calls at Tata, in daily research at ORCA, and in brands I have helped build from nothing. I’m
              now looking for a full-time brand or marketing role from mid-2027.
            </p>
            <div className="type-body mt-10 gap-x-8 border-t border-line pt-7 md:columns-2">
              <p className="drop-cap">
                People ask what the degree has to do with marketing. Quite a lot. International Studies is about why one
                country’s story travels and another’s doesn’t: who is listening, what they already believe, and what
                would change their mind.
              </p>
              <p className="mt-4">
                Marketing gave me a way to put that to use. Customer calls, surveys and segmentation are how you find
                out who is listening. Positioning and storytelling are what you do once you know.
              </p>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-4" delay={0.1}>
            <dl className="border-t border-ink">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] border-b border-line py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-24 lg:grid-cols-4 lg:gap-x-7">
          {shadows.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <figure>
                  <Shadow name={s.name} alt={s.alt} />
                  <figcaption className="mt-4">
                    <h3 className="font-serif text-[1.45rem] leading-tight tracking-[-0.02em] lg:text-[1.75rem]">{s.title}</h3>
                    <p className="mt-1.5 text-muted">{s.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <InkedQuote
          text="Why do people choose this one and not that one?"
          className="type-display mx-auto mt-16 max-w-[17ch] text-balance text-center text-accent lg:mt-28"
        />

        <Reveal className="mt-16 lg:mt-28">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Ideas from international studies and their counterparts in brand work</caption>
            <thead>
              <tr className="border-b border-ink text-[0.875rem] text-muted sm:text-base">
                <th scope="col" className="w-[44%] pb-3 pr-4 font-normal lg:w-1/2">What nations call it</th>
                <th scope="col" className="pb-3 font-normal">What brands call it</th>
              </tr>
            </thead>
            <tbody className="font-serif text-[clamp(1.3rem,3.2vw,3.2rem)] leading-[1.05] tracking-[-0.025em]">
              {translations.map(([nation, brand]) => (
                <tr key={nation} className="group border-b border-line">
                  <th scope="row" className="py-4 pr-4 text-left font-normal lg:py-5">{nation}</th>
                  <td className="py-4 text-accent lg:py-5">
                    <span className="block transition-transform duration-500 ease-out-soft group-hover:translate-x-3">{brand}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
