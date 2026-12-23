import { ImageReveal, Reveal } from '@/components/common/Reveal'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { TextLink } from '@/components/common/Button'
import { commitments } from '@/data/content'

export function Introduction() {
  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-title text-walnut">More Than Furniture. A Commitment to Craftsmanship.</h2>
            <div className="mt-8 max-w-2xl space-y-5 text-[1.0625rem] lg:mt-12">
              <p>
                Mohsin Furniture is an established woodworking and furniture business with over 15 years of experience. We make furniture and fitted joinery for homes, and carry the same standards into offices, shops and larger commercial buildings.
              </p>
              <p>
                Good woodwork is decided long before the finish goes on: in the measurements, the choice of timber and the way each joint is made. That is where we put our time.
              </p>
            </div>
            <TextLink to="/about" className="mt-6 text-walnut">About the business</TextLink>
          </Reveal>
          <div className="lg:col-span-5">
            <ImageReveal className="aspect-4/5 max-lg:aspect-4/3">
              <Photo name="workshop-hands" sizes="(min-width: 64rem) 38vw, 92vw" className="h-full w-full object-[60%_50%]" />
            </ImageReveal>
            <StockNote className="mt-3 text-muted-deep" />
          </div>
        </div>
        <Reveal className="mt-14 lg:mt-20">
          <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-5">
            {commitments.map((item) => (
              <li key={item.title} className="border-b border-line py-6 sm:pr-6 lg:border-b-0">
                <h3 className="text-[1.5rem] leading-tight text-walnut">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted-deep">{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
