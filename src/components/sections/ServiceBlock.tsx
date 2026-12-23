import { ButtonLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { ImageReveal, Reveal } from '@/components/common/Reveal'
import type { Service } from '@/data/services'
import { cx } from '@/lib/cx'

export type ServiceLayout = 'split' | 'split-reverse' | 'banner' | 'pair'

function Copy({ service, light }: { service: Service; light?: boolean }) {
  return (
    <Reveal>
      <h2 className={cx('text-title', !light && 'text-walnut')}>{service.title}</h2>
      <p className="mt-5 max-w-xl text-[1.0625rem]">{service.description}</p>
      <ul className={cx('mt-7 max-w-xl border-t', light ? 'border-line-dark' : 'border-line')}>
        {service.scope.map((item) => (
          <li key={item} className={cx('border-b py-3 text-[0.9375rem]', light ? 'border-line-dark' : 'border-line')}>{item}</li>
        ))}
      </ul>
      <ButtonLink to={`/contact?service=${service.id}#enquiry`} variant={light ? 'gold' : 'outline'} arrow className="mt-8">
        Enquire<span className="sr-only"> about {service.title}</span>
      </ButtonLink>
    </Reveal>
  )
}

/** One service, in one of four layouts. The page decides the rhythm. */
export function ServiceBlock({ service, layout }: { service: Service; layout: ServiceLayout }) {
  const { id, photo, detailPhoto } = service

  if (layout === 'banner') {
    return (
      <section id={id} className="bg-ink text-cream">
        <ImageReveal className="aspect-4/3 md:aspect-21/9">
          <Photo name={photo} sizes="100vw" className="h-full w-full" />
        </ImageReveal>
        <div className="shell grid gap-x-16 gap-y-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6"><Copy service={service} light /></div>
          {detailPhoto && (
            <ImageReveal className="hidden lg:col-span-5 lg:col-start-8 lg:block">
              <Photo name={detailPhoto} sizes="38vw" className="h-full max-h-[34rem] w-full" />
            </ImageReveal>
          )}
        </div>
      </section>
    )
  }

  if (layout === 'pair' && detailPhoto) {
    return (
      <section id={id} className="shell py-14 lg:py-24">
        <div className="grid gap-4 sm:grid-cols-[3fr_2fr] lg:gap-6">
          <ImageReveal className="aspect-4/3 sm:aspect-auto sm:h-[clamp(18rem,40vw,36rem)]">
            <Photo name={photo} sizes="(min-width: 40rem) 56vw, 92vw" className="h-full w-full" />
          </ImageReveal>
          <ImageReveal className="hidden sm:block sm:h-[clamp(18rem,40vw,36rem)]">
            <Photo name={detailPhoto} sizes="37vw" className="h-full w-full" />
          </ImageReveal>
        </div>
        <div className="mt-10 lg:ml-[41.666%]"><Copy service={service} /></div>
      </section>
    )
  }

  const reverse = layout === 'split-reverse'
  return (
    <section id={id} className="shell grid items-center gap-x-16 gap-y-9 py-14 lg:grid-cols-12 lg:py-24">
      <ImageReveal className={cx('aspect-4/3 lg:col-span-7 lg:aspect-5/4', reverse && 'lg:order-2')}>
        <Photo name={photo} sizes="(min-width: 64rem) 54vw, 92vw" className="h-full w-full" />
      </ImageReveal>
      <div className="lg:col-span-5"><Copy service={service} /></div>
    </section>
  )
}
