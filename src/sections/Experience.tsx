import { Lines, Stage } from '../components/motion'
import { Reveal } from '../components/ui'
import { roles, type Role } from '../content'

function Entry({ role }: { role: Role }) {
  const { featured } = role
  return (
    <li className={featured ? 'textured-ink bg-ink text-sheet' : ''}>
      <Reveal className={`frame ${featured ? 'py-16 lg:py-28' : 'py-12 lg:py-20'}`}>
        <article className="grid-12 gap-y-7">
          <div className={`col-span-12 flex gap-6 lg:col-span-3 lg:flex-col lg:gap-1 ${featured ? 'text-sheet/75' : 'text-muted'}`}>
            <span className={`font-medium ${featured ? 'text-sheet' : 'text-ink'}`}>{role.no}</span>
            <div>
              <p>{role.dates}</p>
              <p>{role.place}</p>
            </div>
          </div>
          <div className={`col-span-12 ${featured ? 'lg:col-span-9' : 'lg:col-span-4'}`}>
            <h3 className={featured ? 'type-display' : 'type-title'}>{role.company}</h3>
            <p className={`mt-3 ${featured ? 'type-lead' : 'text-lg'}`}>{role.title}</p>
          </div>
          <ul
            className={`type-body col-span-12 ${
              featured ? 'grid gap-x-7 gap-y-5 lg:col-span-9 lg:col-start-4 lg:mt-10 lg:grid-cols-2' : 'lg:col-span-5'
            }`}
          >
            {role.points.map((p) => (
              <li
                key={p}
                className={featured ? 'border-t border-sheet/35 pt-4' : 'border-t border-line py-4 first:border-0 first:pt-0 last:pb-0 lg:first:pt-1'}
              >
                {p}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </li>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-ink">
      <div className="frame pt-16 lg:pt-28">
        <Stage>
          <h2 id="experience-title" className="type-display"><Lines lines={['Experience']} /></h2>
        </Stage>
      </div>
      <ol className="mt-6 lg:mt-10">
        {roles.map((r) => (
          <Entry key={r.no} role={r} />
        ))}
      </ol>
    </section>
  )
}
