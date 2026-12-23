import { ButtonLink } from '@/components/common/Button'
import { ReceptionElevation } from '@/components/common/Drawing'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { ImageReveal, Reveal } from '@/components/common/Reveal'
import { commercialSectors } from '@/data/content'

export function CommercialFeature() {
  return (
    <section className="section bg-ink text-cream">
      <div className="shell">
        <Reveal className="grid gap-x-16 gap-y-7 lg:grid-cols-12 lg:items-end">
          <h2 className="text-title lg:col-span-7">Built for Bigger Visions.</h2>
          <div className="lg:col-span-5">
            <p className="text-[1.0625rem] text-cream/85">Professional woodworking solutions for residential and commercial environments.</p>
            <ButtonLink to="/commercial#enquiry" arrow className="mt-7">Discuss a Commercial Project</ButtonLink>
          </div>
        </Reveal>

        <div className="mt-14 grid border border-line-dark lg:mt-20 lg:grid-cols-2">
          <div className="flex items-center border-b border-line-dark p-5 sm:p-10 lg:border-b-0 lg:border-r">
            <ReceptionElevation className="w-full text-cream/80" />
          </div>
          <ImageReveal className="aspect-4/3 lg:aspect-auto lg:min-h-full">
            <Photo name="reception-1" sizes="(min-width: 64rem) 46vw, 92vw" className="h-full w-full" />
          </ImageReveal>
        </div>
        <div className="mt-3 flex flex-col justify-between gap-1 text-cream/70 sm:flex-row">
          <p className="text-[0.8125rem]">From elevation drawing to finished reception</p>
          <StockNote />
        </div>

        <Reveal className="mt-14">
          <ul className="grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
            {commercialSectors.map((sector) => (
              <li key={sector.title} className="bg-ink py-6 sm:px-7 lg:py-8">
                <h3 className="!font-sans text-lg !font-semibold !tracking-normal">{sector.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-cream/70">{sector.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
