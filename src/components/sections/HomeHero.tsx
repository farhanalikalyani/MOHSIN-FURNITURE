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
      {/* Flat tint plus a floor-to-ceiling falloff, so text stays legible on any replacement photo */}
      <div aria-hidden className="absolute inset-0 bg-ink/10" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/95 from-5% via-ink/60 via-40% to-ink/35" />

      <div className="shell relative grid gap-x-16 gap-y-8 pb-12 pt-32 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:pb-16">
        <h1 className="animate-rise text-hero">
          <span className="block xl:whitespace-nowrap">Crafted with Precision.</span> <span className="block">Built to Inspire.</span>
        </h1>
        <div className="max-w-xl animate-rise [animation-delay:180ms] lg:pb-2">
          <p className="text-[1.0625rem] leading-relaxed text-cream/90">
            From bespoke furniture to complete architectural woodwork solutions, we bring craftsmanship, quality and thoughtful design to every project.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/portfolio" arrow>Explore Our Work</ButtonLink>
            <ButtonLink to="/contact#enquiry" variant="outline-light">Discuss Your Project</ButtonLink>
          </div>
          <StockNote className="mt-6 text-cream/75" />
        </div>
      </div>
    </section>
  )
}
