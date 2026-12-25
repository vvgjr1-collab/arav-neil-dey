import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { folders } from '../content'
import { Folder } from './Folder'

/** Pixels a second. */
const SPEED = 42

/**
 * The project folders, drifting past in a loop. Hovering, tabbing into them or
 * the Pause button stops them, and they can be dragged. Without JavaScript or
 * with reduced motion they are a plain row to scroll by hand.
 */
export function FolderStrip() {
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const seen = useInView(box)
  const still = useReducedMotion()
  const [copies, setCopies] = useState(1)
  const [paused, setPaused] = useState(false)
  const held = useRef(false)
  const offset = useRef<number | null>(null)
  const dragged = useRef(false)
  const looping = copies > 1

  // Enough copies that the loop never shows a gap.
  useEffect(() => {
    if (still) return setCopies(1)
    const fit = () => {
      const row = track.current
      if (row) setCopies(Math.ceil(innerWidth / setWidth(row)) + 1)
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [still])

  useEffect(() => {
    const row = track.current
    if (!looping || !row || !box.current) return
    offset.current ??= gutter(box.current)
    let last = 0
    let frame = 0
    const step = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 0
      last = now
      if (!paused && !held.current) offset.current! -= (SPEED * dt) / 1000
      const w = setWidth(row)
      row.style.transform = `translate3d(${(((offset.current! % w) + w) % w) - w}px,0,0)`
      frame = requestAnimationFrame(step)
    }
    if (seen) frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [looping, seen, paused])

  // Dragging, with a mouse or a finger. A drag must not count as a click.
  useEffect(() => {
    const el = box.current
    if (!looping || !el) return
    let from: number | null = null
    let moved = 0
    let resume = 0
    const down = (e: PointerEvent) => {
      from = e.clientX
      moved = 0
      dragged.current = false
      clearTimeout(resume)
      held.current = true
    }
    const move = (e: PointerEvent) => {
      if (from === null) return
      offset.current! += e.clientX - from
      moved += Math.abs(e.clientX - from)
      from = e.clientX
      if (moved > 8) dragged.current = true
    }
    const up = (e: PointerEvent) => {
      if (from === null) return
      from = null
      setTimeout(() => (dragged.current = false)) // once this release's own click has passed
      if (e.pointerType !== 'mouse') resume = window.setTimeout(() => (held.current = false), 2000)
      else if (!el.matches(':hover')) held.current = false
    }
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    return () => {
      clearTimeout(resume)
      el.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
    }
  }, [looping])

  return (
    <nav aria-label="Project files" className="mt-14 border-t border-ink pt-3 lg:mt-20">
      <div className="flex items-center justify-between">
        <p className="type-label">Project files</p>
        {looping && (
          <button type="button" onClick={() => setPaused(!paused)} className="type-label -my-3 min-h-11 pl-4">
            <span className="link-line">{paused ? 'Play' : 'Pause'}</span>
            <span className="sr-only"> the moving project files</span>
          </button>
        )}
      </div>
      <div
        ref={box}
        className={`mx-[calc(50%-50vw)] mt-5 pb-5 pt-3 ${looping ? 'cursor-grab touch-pan-y select-none overflow-x-clip active:cursor-grabbing' : 'overflow-x-auto pl-[max(clamp(1.25rem,2.8vw,2.75rem),calc(50vw-50rem+2.75rem))]'}`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && (held.current = true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && !e.buttons && (held.current = false)}
        onClickCapture={(e) => {
          if (dragged.current) e.preventDefault()
        }}
        onFocus={(e) => {
          // Keyboard focus stops the row and brings a folder that is out of view back in.
          if (!looping || !e.target.matches(':focus-visible')) return
          held.current = true
          const item = e.target.closest('li')!
          const { left, right } = item.getBoundingClientRect()
          if (left < 0 || right > innerWidth) offset.current = item.offsetLeft ? gutter(box.current!) - item.offsetLeft : -1
        }}
        onBlur={() => (held.current = false)}
      >
        <ul ref={track} className="relative flex w-max">
          {Array.from({ length: copies }, (_, copy) =>
            folders.map((f) => (
              <li key={`${copy}-${f.slug}`} aria-hidden={copy > 0 || undefined} className="w-[16.5rem] shrink-0 pr-4 lg:w-[20rem] lg:pr-6">
                <Folder {...f} tabIndex={copy > 0 ? -1 : undefined} />
              </li>
            )),
          )}
        </ul>
      </div>
    </nav>
  )
}

/** Width of one full set of folders. */
const setWidth = (row: HTMLElement) => (row.firstElementChild as HTMLElement).offsetWidth * folders.length

/** Where the page's text starts, so the first folder lines up with it. */
const gutter = (el: HTMLElement) => el.parentElement!.getBoundingClientRect().left
