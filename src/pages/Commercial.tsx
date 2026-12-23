import { ButtonAnchor, TextLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { CommercialForm } from '@/components/forms/CommercialForm'
import { commercialAreas, commercialSteps, tenderPack } from '@/data/content'

const packs = [
  { title: 'If you have drawings', audience: 'Architects, designers and contractors', items: tenderPack.withDrawings },
  { title: 'If you are starting from an idea', audience: 'Plaza, office and shop owners', items: tenderPack.withoutDrawings },
]

export default function Commercial() {
  return (
    <>
      <section className="bg-ink text-cream">
        <div className="shell animate-rise pb-12 pt-28 lg:pb-16 lg:pt-40">
          <h1 className="text-hero">Built for Bigger Visions.</h1>
          <div className="mt-7 grid gap-x-16 gap-y-7 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-2xl text-lead text-cream/90">
              Woodwork packages for plazas, offices, retail and corporate interiors. Send a drawing set or a rough brief, and we work out the scope with you.
            </p>
            <div className="flex flex-col gap-x-7 gap-y-2 sm:flex-row sm:items-center">
              <ButtonAnchor href="#enquiry" arrow>Discuss a Commercial Project</ButtonAnchor>
              <TextLink to="/portfolio?category=Commercial">View Commercial Portfolio</TextLink>
            </div>
          </div>
        </div>
        <Photo name="lift-lobby" priority sizes="100vw" className="h-[clamp(18rem,52vw,46rem)] w-full" />
      </section>

      <section className="section shell">
        <h2 className="max-w-3xl text-title text-walnut">What we can take on, by part of the building</h2>
        <ul className="mt-8 border-t border-line lg:mt-12">
          {commercialAreas.map((area) => (
            <li key={area.title} className="grid grid-cols-[1fr_6rem] items-center gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[1fr_10rem] lg:grid-cols-[22rem_1fr_13rem] lg:gap-x-12">
              <h3 className="text-heading text-walnut max-lg:self-end">{area.title}</h3>
              <p className="max-w-xl max-lg:row-start-2 max-lg:self-start max-lg:text-[0.9375rem]">{area.items}</p>
              <Photo name={area.photo} decorative sizes="(min-width: 64rem) 13rem, 10rem" className="aspect-4/3 w-full max-lg:row-span-2" />
            </li>
          ))}
        </ul>
        <StockNote className="mt-4 text-muted-deep" />
      </section>

      <section className="border-y border-line bg-white">
        <div className="shell section">
          <h2 className="max-w-3xl text-title text-walnut">What to send us for a useful quotation</h2>
          <div className="mt-8 grid gap-x-16 gap-y-10 lg:mt-12 lg:grid-cols-2">
            {packs.map((pack) => (
              <div key={pack.title}>
                <h3 className="label text-walnut">{pack.title}</h3>
                <p className="text-[0.9375rem] text-muted-deep">{pack.audience}</p>
                <ul className="mt-4 border-t border-line">
                  {pack.items.map((item) => <li key={item} className="border-b border-line py-3">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <h2 className="max-w-3xl text-title text-walnut">What you receive at each step</h2>
        <ol className="mt-8 border-t border-line lg:mt-12">
          {commercialSteps.map((step, i) => (
            <li key={step.title} className="grid gap-x-12 gap-y-1 border-b border-line py-5 lg:grid-cols-[18rem_1fr_18rem]">
              <h3 className="label text-walnut">{i + 1}. {step.title}</h3>
              <p>{step.text}</p>
              <p className="font-semibold text-gold-deep">{step.receive}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="enquiry" className="border-t border-line bg-white">
        <div className="shell section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-title text-walnut">Commercial enquiry</h2>
            <p className="mt-5 text-lead">Tell us about the space and the scope. The more you can share now, the more useful our first reply will be.</p>
          </div>
          <div className="lg:col-span-8"><CommercialForm /></div>
        </div>
      </section>
    </>
  )
}
