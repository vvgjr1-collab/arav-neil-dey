import { Arrow, PdfLink, Reveal } from '../components/ui'
import { person } from '../content'

export function Contact() {
  const mail = `mailto:${person.email}`
  return (
    <footer id="contact" aria-labelledby="contact-title" className="textured-ink bg-accent text-sheet">
      <div className="frame pb-7 pt-16 lg:pt-28">
        <Reveal>
            <h2 id="contact-title" className="text-[clamp(3.4rem,10vw,11rem)] font-serif leading-[0.9] tracking-[-0.04em]">Have something interesting in mind?</h2>
            <p className="type-lead mt-7 max-w-[30rem]">
              Always interested in conversations around brands, people, and ideas.
            </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-4">
          <a
              href={mail}
              className="group inline-flex min-h-14 items-center gap-3 bg-sheet px-7 text-lg font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-sheet"
            >
              Let’s talk
              <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
              <PdfLink href={person.resume} label="View resume" detail="PDF, 1 page" className="text-lg" />
            </div>
        </Reveal>

        <address className="mt-16 grid gap-x-7 border-t border-sheet/40 not-italic sm:grid-cols-3 lg:mt-28">
          {[
            ['Email', person.email, mail],
            ['Phone', person.phone, `tel:${person.phone.replace(/\s/g, '')}`],
            ['Location', person.location, ''],
          ].map(([label, value, href]) => (
            <div key={label} className="border-b border-sheet/40 py-5 sm:border-0">
              <p className="type-label">{label}</p>
              <p className="mt-1 text-[clamp(1.2rem,1.9vw,1.75rem)] tracking-[-0.02em]">
                {href ? <a href={href} className="link-line">{value}</a> : value}
              </p>
            </div>
          ))}
        </address>

        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-1 text-xs font-medium uppercase tracking-[0.04em] lg:mt-24">
          <span>{person.name}</span>
          <span>{person.role}</span>
          <span>{person.location}</span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  )
}
