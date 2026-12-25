import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { person } from '../content'
import { Drift } from './motion'

/** Arav's photograph once `person.portrait` is set; until then, his bow and arrow. */
export function Portrait({ className = '' }: { className?: string }) {
  if (!person.portrait) return <Bow className={className} />
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <Drift className="absolute inset-x-0 -top-20 bottom-0">
        <img src={person.portrait} alt={`Portrait of ${person.name}`} fetchPriority="high" className="size-full object-cover" />
      </Drift>
    </div>
  )
}

/** The shadow of a drawn bow. Scrolling looses the arrow. */
function Bow({ className }: { className: string }) {
  const still = useReducedMotion()
  const { scrollY } = useScroll()
  const x = useTransform(scrollY, [40, 420], ['0%', still ? '0%' : '-230%'])
  return (
    <div
      role="img"
      aria-label="Shadow of a bow and arrow on a sunlit wall"
      className={`relative w-full overflow-hidden bg-[#ead9c3] ${className}`}
    >
      {/* As tall as the frame at the photo's own 8:5, placed so the bow stays in view when the sides are cropped. */}
      <div className="absolute inset-y-0 left-[77%] aspect-[1.6] -translate-x-[77%]">
        <img src="./shadows/bow.jpg" alt="" fetchPriority="high" className="size-full max-w-none" />
        <div className="absolute left-[39.183%] top-[48.307%] w-[36.875%] origin-[96%_50%] rotate-[9deg] mix-blend-multiply">
          <m.img src="./shadows/arrow.png" alt="" className="w-full max-w-none" style={{ x }} />
        </div>
      </div>
    </div>
  )
}
