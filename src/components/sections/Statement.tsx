import { TextLink } from '@/components/common/Button'
import { business } from '@/data/business'

export function Statement() {
  return (
    <section className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="text-title text-walnut">
          More Than Furniture. <span className="sm:block">A Commitment to Craftsmanship.</span>
        </h2>
        <p className="mt-7 max-w-2xl text-lead">
          Mohsin Furniture is an established woodworking and furniture business. We make furniture and fitted joinery for homes and take on woodwork for commercial interiors, with the same attention to measurement, material and joints in both.
        </p>
        <TextLink to="/about" className="mt-4 text-walnut">About the business</TextLink>
      </div>
      <p className="flex items-end gap-5 border-t border-line pt-8 text-walnut lg:col-span-4 lg:col-start-9 lg:flex-col lg:items-start lg:justify-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <span className="font-display text-[clamp(6rem,11vw,10rem)] font-medium leading-[0.78] tracking-[-0.05em] [font-variant-numeric:lining-nums]">
          {business.experienceYears}
        </span>{' '}
        <span className="label max-w-32 lg:mt-3 lg:max-w-none">Years of Experience</span>
      </p>
    </section>
  )
}
