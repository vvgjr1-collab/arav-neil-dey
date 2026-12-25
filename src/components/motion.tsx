import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'

/**
 * Marks its subtree once it scrolls into view. The movement itself is CSS
 * (see "Staged motion" in index.css), so it stays cheap and switches off for
 * reduced motion, print and no JavaScript.
 */
export function Stage({ children, className, amount = 0.35 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount })
  return (
    <div ref={ref} data-stage={seen ? 'in' : 'out'} className={className}>
      {children}
    </div>
  )
}

/** Headline lines that rise from behind their own baseline. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <span key={line} className="-mb-[0.2em] block overflow-clip pb-[0.2em]">
      <span className="rise block" style={{ transitionDelay: `${i * 110}ms` }}>
        {line}{' '}
      </span>
    </span>
  ))
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <m.span data-reveal style={{ opacity }}>
      {children}{' '}
    </m.span>
  )
}

/** A pull quote that inks in, word by word, at the reader's scroll speed. */
export function InkedQuote({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={still ? [-1, 0] : [i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

/** Counts up once when seen. The final number holds the width, so nothing shifts. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.5 })
  const still = useReducedMotion()
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (still) return setValue(to)
    if (!seen) return setValue(0)
    const run = animate(0, to, { duration: 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => setValue(Math.round(v)) })
    return () => run.stop()
  }, [seen, still, to])

  return (
    <span ref={ref} className="relative inline-block">
      <span className={`block ${value === to ? '' : 'opacity-0'}`}>{to}</span>
      {value !== to && (
        <span aria-hidden="true" className="absolute right-0 top-0 leading-[inherit]">
          {value}
        </span>
      )}
    </span>
  )
}

/** Moves its content a little slower than the page. */
export function Drift({ children, className, distance = 70 }: { children: ReactNode; className?: string; distance?: number }) {
  const still = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, still ? 0 : distance])
  return (
    <m.div className={className} style={{ y }}>
      {children}
    </m.div>
  )
}

/** Thin reading-progress line under the header. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-14 z-40 h-[3px] origin-left bg-accent lg:top-16"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
