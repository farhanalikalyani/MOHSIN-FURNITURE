import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { ButtonLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'

export function HomeHero() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <section ref={section} className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-cream">
      <m.div style={{ y }} className="absolute inset-0">
        <Photo name="hero" sizes="100vw" priority className="h-full w-full animate-settle object-[35%_50%] md:object-center" />
      </m.div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/95 from-5% via-ink/50 via-40% to-ink/15" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/60 to-transparent" />

      <div className="shell relative pb-10 pt-32 lg:pb-14">
        <h1 className="animate-rise text-hero">
          <span className="block">Crafted with Precision.</span> <span className="block">Built to Inspire.</span>
        </h1>
        <div className="mt-7 grid animate-rise gap-x-16 gap-y-7 [animation-delay:160ms] lg:mt-9 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-lead text-cream/90">
            From bespoke furniture to complete architectural woodwork solutions, we bring craftsmanship, quality and thoughtful design to every project.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/portfolio" arrow className="whitespace-nowrap">Explore Our Work</ButtonLink>
            <ButtonLink to="/contact#enquiry" variant="outline-light" className="whitespace-nowrap">Discuss Your Project</ButtonLink>
          </div>
        </div>
        <StockNote className="mt-6 text-cream/75" />
      </div>
    </section>
  )
}
