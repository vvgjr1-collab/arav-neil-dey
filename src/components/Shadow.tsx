import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

/** Milliseconds one performance lasts. Kept under five seconds, so it never needs a pause button. */
const LENGTH = 4800

type Pt = [number, number]

/** A closed curve through the points, so hand-placed outlines stay soft. */
function smooth(pts: Pt[]) {
  const n = pts.length
  const at = (i: number) => pts[(i + n) % n]
  let d = `M${pts[0]}`
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`
  }
  return d + 'Z'
}

const vars = (v: Record<string, string>) => v as CSSProperties

/** Three arrows. The middle one is drawn, and another takes its place. */
function Archer() {
  const arrow = (
    <>
      <path d="M-5 0H5V1000H-5Z" />
      <path d="M0-14C5-14 7-6 7 6L30-2C38 60 30 150 5 212H-5C-30 150-38 60-30-2L-7 6C-7-6-5-14 0-14Z" />
    </>
  )
  // Top of the arrow, its lean, and the class that moves it along its own shaft.
  const arrows: [number, number, number, string][] = [
    [398, 300, -6, 'sh-arrow-a'],
    [506, 190, 0, 'sh-arrow-b'],
    [608, 330, 5.5, 'sh-arrow-c'],
  ]
  return (
    <g transform="rotate(11 500 1100)">
      {arrows.map(([x, y, lean, name]) => (
        <g key={name} transform={`translate(${x} ${y}) rotate(${lean})`}>
          <g className={name}>{arrow}</g>
        </g>
      ))}
      {/* The quiver, in three pieces so light shows at its bands, and its strap. */}
      <path d="M374 742C374 716 636 716 636 742L633 800H377Z" />
      <path d="M379 811H631L618 1130H392Z" />
      <path d="M393 1141H617L606 1420H404Z" />
      <path d="M630 770C760 800 850 960 860 1400" fill="none" stroke="currentColor" strokeWidth="17" />
    </g>
  )
}

const FLAGS = [
  { x: 188, top: 505, w: 212, h: 262, pole: 470, phase: 0 },
  { x: 445, top: 418, w: 165, h: 285, pole: 386, phase: 1.7 },
  { x: 665, top: 540, w: 190, h: 240, pole: 510, phase: 3.1 },
]

/** The cloth at a moment in time. Wind 0 hangs, 1 flies. */
function cloth({ x, top, w, h, phase }: (typeof FLAGS)[number], t: number, wind: number) {
  const edge = (base: number, lag: number) =>
    Array.from({ length: 11 }, (_, i) => {
      const u = i / 10
      const reach = w * (1 + 0.1 * wind) * u
      const sag = (1 - wind) * h * 0.42 * u ** 3 + wind * h * 0.05 * u
      const wave = Math.sin(u * 5.6 - t * 8.5 + phase + lag) * h * 0.13 * wind * u ** 0.7
      const crease = (1 - wind) * Math.sin(u * 12 + lag * 9) * 4
      return `${(x + reach).toFixed(1)} ${(base + sag * (lag ? 0.35 : 1) + wave + crease).toFixed(1)}`
    })
  return `M${edge(top, 0).join('L')}L${edge(top + h, 0.45).reverse().join('L')}Z`
}

/** Three table flags that catch the wind, then settle. */
function Diplomat({ playing }: { playing: boolean }) {
  const refs = useRef<(SVGPathElement | null)[]>([])
  useEffect(() => {
    if (!playing) return
    let frame = 0
    let start = 0
    const draw = (now: number) => {
      start ||= now
      const s = (now - start) / 1000
      const end = LENGTH / 1000
      const ease = (v: number) => v * v * (3 - 2 * v)
      const wind = s >= end ? 0 : ease(Math.min(1, s / 0.9)) * ease(Math.min(1, (end - s) / 1.3))
      FLAGS.forEach((f, i) => refs.current[i]?.setAttribute('d', cloth(f, s, wind)))
      if (s < end) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [playing])
  return (
    <>
      {FLAGS.map((f, i) => (
        <g key={f.x}>
          <circle cx={f.x} cy={f.pole} r="11" />
          <path d={`M${f.x - 6} ${f.pole}h12V1090h-12Z`} />
          <path ref={(el) => void (refs.current[i] = el)} d={cloth(f, 0, 0)} />
        </g>
      ))}
      <rect x="138" y="1080" width="750" height="18" rx="9" />
    </>
  )
}

const DOG = smooth([
  [191, 494], [187, 518], [197, 536], [232, 543], [276, 556], [300, 580], [306, 615], [284, 665], [268, 725], [265, 780], [276, 850],
  [298, 909], [312, 975], [320, 1036], [312, 1090], [286, 1112], [279, 1128], [300, 1138], [371, 1138], [382, 1120], [383, 1030],
  [398, 984], [416, 1008], [424, 1050], [441, 1092], [418, 1110], [416, 1134], [480, 1139], [590, 1140], [680, 1140], [690, 1090],
  [661, 1045], [652, 990], [643, 920], [628, 836], [606, 772], [562, 687], [510, 618], [483, 580], [454, 541], [425, 477],
  [397, 437], [367, 423], [325, 425], [292, 441], [267, 471], [232, 482],
])
const TAIL = smooth([
  [600, 1060], [661, 1045], [723, 1056], [777, 1076], [826, 1105], [835, 1118], [815, 1131], [747, 1141], [660, 1141], [600, 1138],
])

const JAW = smooth([[300, 552], [262, 577], [226, 598], [213, 613], [219, 628], [246, 630], [282, 628], [312, 650], [330, 600]])

/** Marvel, panting, with his tail going. */
function Marvel() {
  return (
    <>
      <path className="sh-tail" d={TAIL} />
      <path className="sh-jaw" d={JAW} />
      <path d={DOG} />
    </>
  )
}

/** Things dropping into a shopping bag, which gives a little under each one. */
function Builder() {
  const drop = (n: number, x: number, turn: string, shape: ReactNode) => (
    <g transform={`translate(${x} 760)`}>
      <g className="sh-drop" style={vars({ '--turn': turn, animationDelay: `${n * 950}ms` })}>
        {shape}
      </g>
    </g>
  )
  return (
    <>
      {drop(0, 400, '-24deg', <path d="M-52-74H52V74H-52Z" />)}
      {drop(
        1,
        500,
        '70deg',
        <path d="M-48-17H48C40-50 88-58 90-26C114-24 114 24 90 26C88 58 40 50 48 17H-48C-40 50-88 58-90 26C-114 24-114-24-90-26C-88-58-40-50-48-17Z" />,
      )}
      {drop(2, 430, '32deg', <path d="M-16-96H16V-58C40-48 44-34 44-14V80H-44V-14C-44-34-40-48-16-58Z" />)}
      <g className="sh-bag">
        <g fill="none" stroke="currentColor" strokeWidth="14">
          <path d="M352 610C356 520 388 446 440 443C500 442 532 520 536 606" />
          <path d="M392 610C396 530 428 474 474 474C526 476 556 540 560 604" />
        </g>
        <path d="M272 604L575 592H640L664 612L672 760L679 1078L470 1083L256 1080L262 860Z" />
        <g className="sh-tag">
          {/* Tied round the handle, then threaded through the tag. */}
          <circle cx="536" cy="517" r="13" />
          <path d="M536 517C600 500 690 520 724 612" fill="none" stroke="currentColor" strokeWidth="11" />
          <path fillRule="evenodd" d="M700 606L728 588L756 604L792 752L781 764L713 780L699 767L674 640ZM726 610a11 11 0 1 0 .1 0Z" />
        </g>
      </g>
    </>
  )
}

export type ShadowName = 'archer' | 'diplomat' | 'marvel' | 'builder'

/**
 * A shadow on a sunlit wall. It performs once each time it comes into view,
 * and again on hover or tap. With reduced motion it is a still picture.
 */
export function Shadow({ name, alt }: { name: ShadowName; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.6 })
  const still = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (seen && !still) setPlaying(true)
  }, [seen, still])
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setPlaying(false), LENGTH + 100)
    return () => clearTimeout(id)
  }, [playing])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      data-playing={playing || undefined}
      onPointerEnter={() => !still && setPlaying(true)}
      className="relative aspect-[4/5] overflow-hidden bg-[#ead9c3]"
    >
      <img src="./shadows/wall.jpg" alt="" width={1000} height={1250} loading="lazy" className="size-full" />
      <svg viewBox="0 0 1000 1250" aria-hidden="true" className="absolute inset-0 size-full mix-blend-multiply" fill="currentColor" color="#cdbdb3">
        <filter id={`soft-${name}`} filterUnits="userSpaceOnUse" x="-60" y="-60" width="1120" height="1370">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <g filter={`url(#soft-${name})`}>
          {name === 'archer' && <Archer />}
          {name === 'diplomat' && <Diplomat playing={playing} />}
          {name === 'marvel' && <Marvel />}
          {name === 'builder' && <Builder />}
        </g>
      </svg>
    </div>
  )
}
