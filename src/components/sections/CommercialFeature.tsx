import { ButtonLink, TextLink } from '@/components/common/Button'
import { ReceptionElevation } from '@/components/common/Drawing'
import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { commercialAreas } from '@/data/content'

/** Drawing and photograph share one edge-to-edge spread, like a page from a tender document. */
export function CommercialFeature() {
  return (
    <section className="border-y border-line bg-white lg:grid lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-12 px-[clamp(1.25rem,4.5vw,4.5rem)] py-16 lg:py-20 lg:pl-(--gutter)">
        <div>
          <h2 className="text-title text-walnut">Built for Bigger Visions.</h2>
          <p className="mt-5 max-w-lg text-lead">Professional woodworking solutions for residential and commercial environments.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink to="/commercial#enquiry" variant="dark" arrow>Discuss a Commercial Project</ButtonLink>
            <TextLink to="/commercial" className="text-walnut">How we work with teams</TextLink>
          </div>
        </div>
        <ReceptionElevation className="w-full max-w-2xl text-walnut [--drawing-fill:var(--color-white)]" />
        <p className="max-w-xl text-[0.9375rem] text-muted-deep">
          {commercialAreas.map((area) => area.title).join(', ')}.
        </p>
      </div>
      <ImageReveal className="aspect-4/3 lg:relative lg:aspect-auto lg:min-h-[44rem]">
        <Photo name="reception-1" sizes="(min-width: 64rem) 50vw, 100vw" className="h-full w-full lg:absolute lg:inset-0" />
      </ImageReveal>
    </section>
  )
}
