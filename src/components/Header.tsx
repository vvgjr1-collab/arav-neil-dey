import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Arrow } from './ui'
import { nav, person } from '../content'
import { useActiveSection, useOnScreen } from '../lib/hooks'

export function Availability({ className = '' }: { className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.04em] ${className}`}>
      <span aria-hidden="true" className="pulse size-[7px] shrink-0 rounded-full bg-accent" />
      {person.availability}
    </p>
  )
}

/** Arav Neil Dey: A, N, D, and so "&". It spells itself out once on arrival, then on hover. */
function Mark() {
  return (
    <span aria-hidden="true" className="block size-10 overflow-clip bg-accent text-sheet">
      <span className="mark-roll block transition-transform duration-500 ease-out-soft group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2">
        <span className="grid size-10 place-items-center pt-1 font-serif text-[1.95rem] font-medium leading-none tracking-normal">&amp;</span>
        <span className="grid size-10 place-items-center text-[0.8rem] font-bold leading-none tracking-[0.03em]">AND</span>
      </span>
    </span>
  )
}

export function Header({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(nav.map((n) => n.id), onHome)

  // The nameplate already says the name; the header takes over once it scrolls away.
  const nameplate = useOnScreen('nameplate', onHome)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 textured border-b border-line bg-paper">
      <div className="frame flex h-14 items-center justify-between gap-6 lg:h-16">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-[0.95rem] font-bold uppercase tracking-[-0.01em]"
        >
          <Mark />
          <span className={nameplate && !open ? 'sr-only' : ''}>{person.name}</span>
          <span className="sr-only">, home</span>
        </a>

        <Availability className={`mr-auto hidden ${nameplate ? 'lg:flex' : 'xl:flex xl:border-l xl:border-line xl:pl-6'}`} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-7">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'location' : undefined}
                  className="group relative block py-2 text-[0.95rem]"
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out-soft group-hover:scale-x-100 group-aria-[current]:scale-x-100"
                  />
                </a>
              </li>
            ))}
            <li>
              <a href={person.resume} target="_blank" rel="noopener" className="group flex items-center gap-1.5 py-2 text-[0.95rem]">
                Resume
                <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">PDF, opens in a new tab</span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 ml-auto min-h-11 cursor-pointer px-3 text-[0.95rem] font-medium lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-3.5rem)] overflow-y-auto textured border-t border-line bg-paper lg:hidden"
          >
            <div className="frame flex min-h-full flex-col justify-between pb-8 pt-4">
              <ul>
                {nav.map((n) => (
                  <li key={n.id} className="border-b border-line">
                    <a href={`#${n.id}`} onClick={() => setOpen(false)} className="type-title block py-4">
                      {n.label}
                    </a>
                  </li>
                ))}
                <li className="border-b border-line">
                  <a href={person.resume} target="_blank" rel="noopener" className="type-title flex items-center gap-3 py-4">
                    Resume <Arrow />
                    <span className="sr-only">PDF, opens in a new tab</span>
                  </a>
                </li>
              </ul>
              <Availability className="pt-8" />
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
