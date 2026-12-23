import { Reveal } from '@/components/common/Reveal'
import { business } from '@/data/business'

/** The numeral is cut from a photograph of timber, so the claim is literally made of wood. */
export function Experience() {
  return (
    <section className="border-y border-line bg-white">
      <div className="shell grid items-center gap-x-16 gap-y-2 py-14 lg:grid-cols-[auto_1fr] lg:py-16">
        <Reveal>
          <p
            aria-hidden
            className="w-fit bg-walnut bg-cover bg-center bg-clip-text pr-4 font-display text-[clamp(10rem,30vw,24rem)] font-medium leading-[0.82] tracking-[-0.05em] text-transparent [font-variant-numeric:lining-nums]"
            style={{ backgroundImage: 'url(/images/curve-3-960.webp)' }}
          >
            {business.experienceYears}
          </p>
        </Reveal>
        <Reveal delay={0.12} className="max-w-xl">
          <h2 className="text-title text-walnut">
            <span className="sr-only">{business.experienceYears} </span>Years of Experience
          </h2>
          <p className="mt-5 text-[1.0625rem]">
            More than fifteen years of measuring, cutting, joining and fitting. It shows in the questions we ask before starting, and in the problems that never reach your site.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
