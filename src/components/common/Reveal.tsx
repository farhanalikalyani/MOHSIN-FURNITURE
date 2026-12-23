import type { ReactNode } from 'react'
import { m } from 'framer-motion'

const ease = [0.22, 0.7, 0.2, 1] as const

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

/** Fades content up once as it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </m.div>
  )
}

/** Uncovers a photograph from the bottom edge while it settles into place. */
export function ImageReveal({ children, className }: Omit<RevealProps, 'delay'>) {
  return (
    <m.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <m.div
        data-reveal
        className="h-full overflow-hidden"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.1, ease }}
      >
        <m.div
          className="h-full"
          variants={{ hidden: { scale: 1.1 }, shown: { scale: 1 } }}
          transition={{ duration: 1.5, ease }}
        >
          {children}
        </m.div>
      </m.div>
    </m.div>
  )
}
