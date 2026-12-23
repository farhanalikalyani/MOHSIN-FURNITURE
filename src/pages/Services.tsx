import { StockNote } from '@/components/common/Notices'
import { FinalCta } from '@/components/sections/FinalCta'
import { PlainHero } from '@/components/sections/ImageHero'
import { ServiceBlock, type ServiceLayout } from '@/components/sections/ServiceBlock'
import { business } from '@/data/business'
import { services } from '@/data/services'

const rhythm: ServiceLayout[] = ['split', 'pair', 'split-reverse', 'split', 'banner']

export default function Services() {
  return (
    <>
      <PlainHero
        title="Furniture, joinery and repair"
        text="From a single table to the woodwork for a whole building. Choose a service to see what it covers, then send us the details of your project."
      >
        <nav aria-label="On this page" className="mt-10 border-t border-line pt-4 lg:mt-14">
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`#${service.id}`} className="inline-flex min-h-11 items-center py-1 font-semibold leading-snug text-walnut transition-colors duration-300 hover:text-gold-deep">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {business.showPlaceholderNotices && (
          <div className="mt-4 text-muted-deep">
            <StockNote />
            <p className="text-[0.8125rem]">Service list to be confirmed by the business</p>
          </div>
        )}
      </PlainHero>
      <div className="pb-14 lg:pb-24">
        {services.map((service, i) => (
          <ServiceBlock key={service.id} service={service} layout={rhythm[i % rhythm.length]} />
        ))}
      </div>
      <FinalCta />
    </>
  )
}
