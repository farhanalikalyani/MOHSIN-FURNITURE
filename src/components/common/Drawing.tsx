import type { ReactNode } from 'react'
import { m } from 'framer-motion'

const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`

/** A line that draws itself when its parent <DrawingFrame> scrolls into view. */
function Line({ d, delay = 0, width = 1.25, stroke = 'currentColor', fill = 'none' }: { d: string; delay?: number; width?: number; stroke?: string; fill?: string }) {
  return (
    <m.path
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } }}
      transition={{ duration: 1.3, delay, ease: 'easeInOut', opacity: { duration: 0.2, delay } }}
    />
  )
}

/** For dashed lines, fills and labels, which fade rather than draw. */
function Fade({ delay = 0.8, children }: { delay?: number; children: ReactNode }) {
  return (
    <m.g variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }} transition={{ duration: 0.7, delay }}>
      {children}
    </m.g>
  )
}

function DrawingFrame({ viewBox, label, className, children }: { viewBox: string; label: string; className?: string; children: ReactNode }) {
  return (
    <m.svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </m.svg>
  )
}

const GOLD = 'var(--color-gold)'

const stages = [
  {
    label: 'Loose pencil sketch of a sideboard',
    art: (
      <>
        <Line d="M0 150C80 148 180 151 260 150" width={0.9} />
        <Line d="M27 63C90 60 170 64 234 61M31 60C100 64 160 60 229 64" />
        <Line d="M30 58C28 85 32 110 29 136M228 60C232 88 227 108 231 135" delay={0.2} />
        <Line d="M26 132C95 135 165 130 235 133" delay={0.35} />
        <Line d="M97 64C95 88 99 108 96 131M163 62C165 90 161 110 164 132" delay={0.5} />
        <Line d="M44 133C43 140 45 145 44 150M216 133C218 140 215 146 217 150" delay={0.6} />
        <Line d="M60 98C66 94 72 102 66 104M192 97C198 94 203 101 197 104" delay={0.8} stroke={GOLD} width={1.6} />
      </>
    ),
  },
  {
    label: 'Measured drawing of the sideboard with dimension lines',
    art: (
      <>
        <Line d="M0 150H260" width={0.9} />
        <Line d={rect(30, 62, 200, 70)} />
        <Line d="M97 62v70M163 62v70M44 132v18M216 132v18" delay={0.25} />
        <Fade>
          <path d="M97 62L30 97L97 132M163 62L230 97L163 132" fill="none" stroke="currentColor" strokeWidth={0.8} strokeDasharray="4 4" />
        </Fade>
        <Line d="M30 40H230M30 34v22M97 36v8M163 36v8M230 34v22" delay={0.6} stroke={GOLD} width={1.4} />
        <Line d="M246 62V150M240 62h12M240 150h12M242 132h8" delay={0.8} stroke={GOLD} width={1.4} />
      </>
    ),
  },
  {
    label: 'The sideboard as separate parts, ready for assembly',
    art: (
      <>
        <Line d="M0 150H260" width={0.9} />
        <Line d={rect(30, 26, 200, 8)} />
        <Line d={`${rect(16, 52, 8, 70)}${rect(236, 52, 8, 70)}`} delay={0.2} />
        <Line d={`${rect(44, 56, 50, 58)}${rect(105, 56, 50, 58)}${rect(166, 56, 50, 58)}`} delay={0.35} />
        <Line d={rect(30, 130, 200, 7)} delay={0.5} />
        <Fade>
          <path d="M20 50V30M240 50V30M20 124V134M240 124V134M69 54V36M130 54V36M191 54V36M69 116V128M130 116V128M191 116V128" fill="none" stroke={GOLD} strokeWidth={1.4} strokeDasharray="3 4" />
        </Fade>
      </>
    ),
  },
  {
    label: 'The finished sideboard in place',
    art: (
      <>
        <Line d="M0 150H260" width={0.9} />
        <Fade delay={0.3}>
          <path d={rect(30, 62, 200, 70)} fill="var(--color-walnut)" />
          <path d="M44 132v18M216 132v18" stroke="var(--color-walnut)" strokeWidth={3} />
        </Fade>
        <Line d={rect(30, 62, 200, 70)} />
        <Fade delay={0.8}>
          <path d="M103 66v62M109 66v62M115 66v62M121 66v62M127 66v62M133 66v62M139 66v62M145 66v62M151 66v62M157 66v62" stroke={GOLD} strokeWidth={1} opacity={0.75} />
          <path d="M97 62v70M163 62v70" stroke="var(--color-cream)" strokeWidth={0.8} opacity={0.5} />
          <path d="M88 90v14M172 90v14" stroke={GOLD} strokeWidth={2.2} strokeLinecap="round" />
        </Fade>
        <Line d="M56 62c-7-6-7-16-2-21v-7h8v7c5 5 5 15-2 21z" delay={0.9} />
        <Line d="M58 34C57 26 52 21 46 18M58 34C59 24 64 19 71 16" delay={1.2} stroke={GOLD} />
      </>
    ),
  },
]

/** The same sideboard at each stage of a project: sketch, drawing, parts, finished piece. */
export function StageDrawing({ stage, className }: { stage: number; className?: string }) {
  const { label, art } = stages[stage]
  return (
    <DrawingFrame viewBox="0 0 260 165" label={label} className={className}>
      {art}
    </DrawingFrame>
  )
}

const slats = Array.from({ length: 27 }, (_, i) => 72 + i * 18)

/** Elevation of a slatted reception wall and counter, in the style of a shop drawing. */
export function ReceptionElevation({ className }: { className?: string }) {
  return (
    <DrawingFrame viewBox="0 0 640 470" label="Line drawing of a reception counter in front of a slatted timber wall" className={className}>
      <Line d="M24 410H616" width={1.6} />
      <Line d={rect(60, 90, 500, 320)} delay={0.1} />
      <Line d={slats.map((x) => `M${x} 90V410`).join('')} delay={0.3} width={0.9} />
      <Line d="M250 90v66M320 90v66M390 90v66M240 156h20v34h-20zM310 156h20v34h-20zM380 156h20v34h-20z" delay={0.6} fill="var(--drawing-fill, var(--color-ink))" />
      <Line d={rect(150, 290, 340, 120)} delay={0.7} fill="var(--drawing-fill, var(--color-ink))" width={1.6} />
      <Line d={rect(138, 276, 364, 14)} delay={0.8} fill="var(--drawing-fill, var(--color-ink))" width={1.6} />
      <Line d="M166 306h308v88H166z" delay={1} width={0.9} />
      <Line d="M60 52H560M60 42v22M150 46v12M490 46v12M560 42v22" delay={1.1} stroke={GOLD} width={1.4} />
      <Line d="M600 90V410M590 90h22M594 276h14M590 410h22" delay={1.2} stroke={GOLD} width={1.4} />
      <Fade delay={1.5}>
        <g fill="currentColor" fontSize={15} fontFamily="var(--font-sans)" className="max-sm:hidden">
          <text x={60} y={30}>Slatted wall</text>
          <text x={320} y={354} textAnchor="middle">Counter</text>
          <text x={60} y={440}>Finished floor</text>
        </g>
      </Fade>
    </DrawingFrame>
  )
}
