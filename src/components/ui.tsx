import type { ReactNode } from 'react'
import * as m from 'motion/react-m'

/** Quiet entrance as content scrolls into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}

const rotation = { 'up-right': 0, down: 135, left: -135 }

export function Arrow({ to = 'up-right', className = '' }: { to?: keyof typeof rotation; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`inline-block size-[0.72em] shrink-0 ${className}`}
      style={{ rotate: `${rotation[to]}deg` }}
    >
      <path d="M3 13 13 3M4.5 3H13v8.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

/** Horizontal bars, shared by the project spread and the case-study pages. */
export function Bars({
  rows,
  unit,
  max,
  dark = false,
}: {
  rows: { label: string; value: number; accent?: boolean }[]
  unit: string
  max: number
  dark?: boolean
}) {
  return (
    <dl className="grid gap-y-3.5">
      {rows.map((r, i) => (
        <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1.5">
          <dt className="text-[0.95rem] leading-tight">{r.label}</dt>
          <dd className="text-[0.95rem] font-medium">
            {r.value.toLocaleString('en-IN')}
            {unit}
          </dd>
          <div aria-hidden="true" className={`col-span-2 h-3 ${dark ? 'bg-sheet/10' : 'bg-ink/[0.07]'}`}>
            <m.div
              data-reveal
              className={`h-full origin-left ${r.accent ? (dark ? 'bg-sage' : 'bg-accent') : dark ? 'bg-sheet' : 'bg-ink/30'}`}
              style={{ width: `${(r.value / max) * 100}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </div>
        </div>
      ))}
    </dl>
  )
}

/** Opens a PDF in a new tab, and says so before the click. */
export function PdfLink({ href, label, detail, about, className = '' }: { href: string; label: string; detail: string; about?: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={`group inline-flex min-h-11 items-center gap-2.5 ${className}`}>
      <span className="link-line font-medium">
        {label}
        {about && <span className="sr-only">: {about}</span>}
      </span>
      <span className="text-[0.875rem] opacity-75">
        {detail}
        <span className="sr-only">, opens in a new tab</span>
      </span>
    </a>
  )
}
