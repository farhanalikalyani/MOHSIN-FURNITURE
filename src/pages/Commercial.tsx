import { ButtonAnchor, ButtonLink } from '@/components/common/Button'
import { ReceptionElevation } from '@/components/common/Drawing'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { ImageReveal, Reveal } from '@/components/common/Reveal'
import { CommercialForm } from '@/components/forms/CommercialForm'
import { ImageHero } from '@/components/sections/ImageHero'
import { commercialCapabilities, commercialSteps } from '@/data/content'
import { cx } from '@/lib/cx'

const audiences = [
  { title: 'Architects and designers', text: 'Send drawings and finish references. We raise buildability questions early, while they are still easy to answer.' },
  { title: 'Contractors and developers', text: 'Share the scope, programme and site conditions, and we plan the woodwork around them.' },
  { title: 'Plaza, office and shop owners', text: 'No drawings yet? Describe the space and what it needs to do, and we start from there.' },
]

export default function Commercial() {
  return (
    <>
      <ImageHero
        photo="reception-2"
        title="Built for Bigger Visions."
        text="Professional woodworking for plazas, offices, retail and corporate interiors, from the first drawing to the final adjustment on site."
      >
        <ButtonAnchor href="#enquiry" arrow>Discuss a Commercial Project</ButtonAnchor>
        <ButtonLink to="/portfolio?category=Commercial" variant="outline-light">View Commercial Portfolio</ButtonLink>
      </ImageHero>

      <section className="section shell">
        <Reveal>
          <h2 className="max-w-3xl text-title text-walnut">Woodwork that fits into a larger project</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-12 gap-y-9 border-t border-line pt-9 md:grid-cols-3 lg:mt-14">
          {audiences.map((item) => (
            <Reveal key={item.title}>
              <h3 className="text-heading text-walnut">{item.title}</h3>
              <p className="mt-3">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-ink text-cream">
        <div className="shell">
          <Reveal>
            <h2 className="max-w-3xl text-title">Commercial capabilities</h2>
          </Reveal>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
            {commercialCapabilities.map((item, i) => (
              <li key={item.title} className={cx(i < 2 ? 'lg:col-span-3' : 'lg:col-span-2', i === 4 && 'md:max-lg:col-span-2')}>
                <ImageReveal className={cx('aspect-4/3', i === 4 && 'md:max-lg:aspect-21/9')}>
                  <Photo name={item.photo} decorative sizes={i < 2 ? '(min-width: 48rem) 45vw, 92vw' : '(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 92vw'} className="h-full w-full" />
                </ImageReveal>
                <h3 className="mt-5 text-heading">{item.title}</h3>
                <p className="mt-2 max-w-lg text-cream/80">{item.text}</p>
              </li>
            ))}
          </ul>
          <StockNote className="mt-8 text-cream/70" />
        </div>
      </section>

      <section className="section shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="text-title text-walnut">How a commercial project starts</h2>
          </Reveal>
          <ol className="mt-9 border-t border-line">
            {commercialSteps.map((step, i) => (
              <li key={step.title} className="border-b border-line py-6">
                <h3 className="text-heading text-walnut">{i + 1}. {step.title}</h3>
                <p className="mt-1.5">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-ink p-5 sm:p-10">
          <ReceptionElevation className="w-full text-cream/80" />
        </div>
      </section>

      <section id="enquiry" className="border-t border-line bg-white">
        <div className="shell section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-title text-walnut">Commercial enquiry</h2>
            <p className="mt-5 text-[1.0625rem]">Tell us about the space and the scope. The more you can share now, the more useful our first reply will be.</p>
          </Reveal>
          <div className="lg:col-span-8"><CommercialForm /></div>
        </div>
      </section>
    </>
  )
}
