import { useState } from 'react'
import { m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { TextLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { homeServices } from '@/data/services'
import { cx } from '@/lib/cx'

/**
 * Large screens: one full-height scene whose photograph follows the service
 * being pointed at or focused. Small screens: a compact illustrated list.
 */
export function ServicesStage() {
  const [active, setActive] = useState(0)
  const [near, setNear] = useState(false)

  return (
    <section aria-labelledby="services-title" className="bg-ink text-cream">
      <m.div
        className="relative hidden min-h-[min(52rem,100svh)] flex-col justify-center overflow-hidden lg:flex"
        onViewportEnter={() => setNear(true)}
        viewport={{ once: true, margin: '400px' }}
      >
        {homeServices.map((service, i) =>
          near || i === 0 ? (
            <Photo
              key={service.serviceId}
              name={service.photo}
              decorative
              sizes="100vw"
              className={cx('absolute inset-0 h-full w-full transition-opacity duration-700', i === active ? 'opacity-100' : 'opacity-0')}
            />
          ) : null,
        )}
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ink/95 from-15% via-ink/65 via-50% to-transparent to-80%" />
        <div className="shell relative py-20">
          <h2 id="services-title" className="label text-gold">What we make</h2>
          <ul className="mt-5 w-fit">
            {homeServices.map((service, i) => (
              <li key={service.serviceId}>
                <Link
                  to={`/services/${service.serviceId}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[minmax(0,38rem)_20rem] items-center gap-x-10 py-1.5"
                >
                  <span
                    className={cx(
                      'font-display text-[clamp(2rem,3.1vw,2.875rem)] font-medium leading-[1.12] tracking-[-0.015em] transition-colors duration-300',
                      i === active ? 'text-cream' : 'text-cream/60',
                    )}
                  >
                    {service.title}
                  </span>
                  <span className={cx('flex items-center gap-4 text-[0.9375rem] leading-snug transition-opacity duration-300', i === active ? 'opacity-100' : 'opacity-0')}>
                    {service.summary}
                    <ArrowRight aria-hidden size={20} strokeWidth={1.5} className="shrink-0 text-gold" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <TextLink to="/services" className="mt-6">Compare all services</TextLink>
        </div>
      </m.div>

      <div className="shell section lg:hidden">
        <h2 className="text-title">What we make</h2>
        <ul className="mt-6 border-t border-line-dark sm:grid sm:grid-cols-2 sm:gap-x-6">
          {homeServices.map((service) => (
            <li key={service.serviceId} className="border-b border-line-dark">
              <Link to={`/services/${service.serviceId}`} className="grid grid-cols-[5rem_1fr_auto] items-center gap-4 py-3">
                <Photo name={service.photo} decorative sizes="5rem" className="aspect-square w-full" />
                <span>
                  <span className="label block">{service.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-cream/70">{service.summary}</span>
                </span>
                <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="text-gold" />
              </Link>
            </li>
          ))}
        </ul>
        <TextLink to="/services" className="mt-5">Compare all services</TextLink>
      </div>
    </section>
  )
}
