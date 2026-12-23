import { Link } from 'react-router'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { PageIntro } from '@/components/sections/PageIntro'
import { ProjectCta } from '@/components/sections/ProjectCta'
import { business } from '@/data/business'
import { serviceGroups, services } from '@/data/services'
import { cx } from '@/lib/cx'

const columns: Record<number, string> = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

export default function Services() {
  return (
    <>
      <PageIntro
        title="Furniture, joinery and repair"
        text="From a single table to the woodwork for a whole building. Open a service to see what to decide first and what to send for a quotation."
      />
      {serviceGroups.map((group) => {
        const items = services.filter((s) => s.group === group.id)
        return (
          <section key={group.id} aria-labelledby={group.id} className="shell pb-14 lg:pb-24">
            <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-t border-line pt-7">
              <h2 id={group.id} className="text-title text-walnut">{group.title}</h2>
              <p className="text-muted-deep">{group.text}</p>
            </div>
            <ul className={cx('mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2 sm:gap-y-10', columns[Math.min(items.length, 4)])}>
              {items.map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.id}`} className="group grid grid-cols-[6.5rem_1fr] items-center gap-4 sm:block">
                    <span className="block overflow-hidden bg-walnut">
                      <Photo
                        name={service.photo}
                        decorative
                        sizes={`(min-width: 64rem) ${Math.round(94 / items.length)}vw, (min-width: 40rem) 45vw, 7rem`}
                        className={cx(
                          'aspect-square w-full transition-[scale] duration-1000 ease-out-soft group-hover:scale-[1.03]',
                          items.length === 2 ? 'sm:aspect-3/2' : 'sm:aspect-4/5',
                        )}
                      />
                    </span>
                    <span>
                      <span className="label block text-walnut underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-gold sm:mt-4">{service.title}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-normal text-muted-deep">{service.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {business.showPlaceholderNotices && (
        <div className="shell -mt-6 pb-12 text-muted-deep">
          <StockNote />
          <p className="text-[0.8125rem]">Service list to be confirmed by the business</p>
        </div>
      )}
      <ProjectCta />
    </>
  )
}
