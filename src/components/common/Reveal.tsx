import type { ReactNode } from 'react'
import { m } from 'framer-motion'

const ease = [0.22, 0.7, 0.2, 1] as const

/** Uncovers a photograph from the bottom edge while it settles into place. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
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
