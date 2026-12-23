import { TextLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { business } from '@/data/business'

/** The one confirmed figure at full scale, then who the business is. The photograph runs off the left edge. */
export function Experience() {
  return (
    <div className="lg:grid lg:grid-cols-[5fr_7fr]">
      <ImageReveal className="aspect-4/3 lg:relative lg:aspect-auto lg:min-h-[50rem]">
        <Photo name="workshop-hands" sizes="(min-width: 64rem) 42vw, 100vw" className="h-full w-full object-[60%_50%] lg:absolute lg:inset-0" />
      </ImageReveal>
      <div className="flex flex-col justify-between gap-14 px-[clamp(1.25rem,4.5vw,4.5rem)] py-14 lg:py-20 lg:pr-(--gutter)">
        <section>
          <h2 className="flex flex-wrap items-end gap-x-6 gap-y-4 text-walnut">
            <span className="text-[clamp(9rem,21vw,20rem)] leading-[0.7] tracking-[-0.06em]">{business.experienceYears}</span>{' '}
            <span className="text-heading">Years of Experience</span>
          </h2>
        </section>
        <section className="border-t border-line pt-10">
          <h2 className="text-title text-walnut">
            More Than Furniture. <span className="sm:block">A Commitment to Craftsmanship.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lead">
            Mohsin Furniture is an established woodworking and furniture business. We make furniture and fitted joinery for homes and take on woodwork for commercial interiors, with the same attention to measurement, material and joints in both.
          </p>
          <TextLink to="/about" className="mt-3 text-walnut">About the business</TextLink>
          <StockNote className="mt-4 text-muted-deep" />
        </section>
      </div>
    </div>
  )
}
