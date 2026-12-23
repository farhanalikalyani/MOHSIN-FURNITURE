import { useState } from 'react'
import { m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { TextLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { homeServices } from '@/data/services'
import { cx } from '@/lib/cx'

/**
 * One list for every screen. On large screens it sits over a full-height
 * photograph that follows the service being pointed at or focused; on small
 * screens each row carries its own thumbnail instead.
 */
export function ServicesStage() {
  const [active, setActive] = useState(0)
  const [near, setNear] = useState(false)

  return (
    <m.section
      aria-labelledby="services-title"
      className="relative overflow-hidden bg-ink text-cream lg:flex lg:min-h-[min(56rem,100svh)] lg:items-center"
      onViewportEnter={() => setNear(true)}
      viewport={{ once: true, margin: '400px' }}
    >
      <div aria-hidden className="absolute inset-0 hidden lg:block">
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
        <div className="absolute inset-0 bg-linear-to-r from-ink/95 from-25% via-ink/80 via-55% to-transparent to-90%" />
      </div>

      <div className="shell relative py-16 lg:py-20">
        <h2 id="services-title" className="text-title">What we make</h2>
        <ul className="mt-6 border-t border-line-dark sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-6 lg:w-fit lg:border-0">
          {homeServices.map((service, i) => (
            <li key={service.serviceId} className="border-b border-line-dark lg:border-0">
              <Link
                to={`/services/${service.serviceId}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 py-3 lg:grid-cols-[17rem_16rem_auto] lg:gap-x-6 xl:grid-cols-[24rem_19rem_auto] xl:gap-x-8 lg:py-1"
              >
                <Photo name={service.photo} decorative sizes="6rem" className="aspect-square w-full lg:hidden" />
                <span className="lg:contents">
                  <span
                    className={cx(
                      'block font-display text-[1.625rem] font-medium leading-[1.12] tracking-[-0.015em] transition-colors duration-300 lg:text-[clamp(1.875rem,2.7vw,2.5rem)]',
                      i !== active && 'lg:text-cream/65',
                    )}
                  >
                    {service.title}
                  </span>
                  <span className={cx('mt-1 block text-[0.9375rem] leading-snug text-cream/75 transition-opacity duration-300 lg:mt-0 lg:text-cream', i !== active && 'lg:opacity-0')}>
                    {service.summary}
                  </span>
                </span>
                <ArrowRight aria-hidden size={20} strokeWidth={1.5} className={cx('text-gold transition-opacity duration-300 lg:text-cream', i !== active && 'lg:opacity-0')} />
              </Link>
            </li>
          ))}
        </ul>
        <TextLink to="/services" className="mt-6">Compare all services</TextLink>
      </div>
    </m.section>
  )
}
