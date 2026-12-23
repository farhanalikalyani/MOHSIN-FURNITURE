import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { TextLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { Reveal } from '@/components/common/Reveal'
import { homeServices } from '@/data/services'
import { cx } from '@/lib/cx'

/** Desktop: a list that changes one large photograph. Phones: compact rows with a thumbnail each. */
export function ServicesShowcase() {
  const [active, setActive] = useState(0)

  return (
    <section className="section">
      <div className="shell">
        <Reveal className="flex flex-col justify-between gap-x-10 gap-y-4 sm:flex-row sm:items-end">
          <h2 className="max-w-2xl text-title text-walnut">What we make</h2>
          <TextLink to="/services" className="shrink-0 text-walnut">See all services</TextLink>
        </Reveal>

        <div className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-4/5 max-h-[calc(100svh-11rem)] w-full overflow-hidden bg-walnut">
                {homeServices.map((service, i) => (
                  <Photo
                    key={service.serviceId}
                    name={service.photo}
                    decorative
                    sizes="38vw"
                    className={cx(
                      'absolute inset-0 h-full w-full transition-[opacity,scale] duration-700 ease-out-soft',
                      i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                    )}
                  />
                ))}
              </div>
              <StockNote className="mt-3 text-muted-deep" />
            </div>
          </div>

          <ul className="border-t border-line lg:col-span-7">
            {homeServices.map((service, i) => (
              <li key={service.serviceId} className="border-b border-line">
                <Link
                  to={`/services#${service.serviceId}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-5 py-4 sm:grid-cols-[11rem_1fr_auto] sm:gap-x-8 lg:grid-cols-[1fr_auto] lg:py-7"
                >
                  <span className="block aspect-square overflow-hidden sm:aspect-4/3 lg:hidden">
                    <Photo name={service.photo} sizes="(min-width: 40rem) 11rem, 6.5rem" decorative className="h-full w-full" />
                  </span>
                  <span className="block">
                    <span
                      className={cx(
                        'block font-display text-[clamp(1.5rem,1.2rem+1.3vw,2.5rem)] font-medium leading-tight tracking-[-0.015em] transition-colors duration-300',
                        i === active ? 'text-walnut lg:text-gold-deep' : 'text-walnut',
                      )}
                    >
                      {service.title}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-normal text-muted-deep lg:mt-1.5 lg:text-base">{service.summary}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-walnut max-sm:col-start-2 max-sm:mt-2">
                    Explore<span className="sr-only"> {service.title}</span>
                    <ArrowRight aria-hidden size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
