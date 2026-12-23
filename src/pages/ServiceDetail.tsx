import { ArrowLeft, Check } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ButtonLink, TextLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { findService, services } from '@/data/services'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = findService(id)
  if (!service) return <NotFound />
  const enquiry = service.id === 'commercial-woodwork' ? '/commercial#enquiry' : `/contact?service=${service.id}#enquiry`
  const others = services.filter((s) => s.id !== service.id).sort((a, b) => Number(b.group === service.group) - Number(a.group === service.group)).slice(0, 4)

  return (
    <article>
      <header className="lg:grid lg:min-h-[min(50rem,100svh)] lg:grid-cols-2">
        <div className="flex animate-rise flex-col justify-end px-[clamp(1.25rem,4.5vw,4.5rem)] pb-10 pt-24 lg:pb-16 lg:pl-(--gutter) lg:pt-32">
          <Link to="/services" className="group inline-flex min-h-11 w-fit items-center gap-2 text-[0.9375rem] font-semibold text-walnut">
            <ArrowLeft aria-hidden size={16} className="transition-transform duration-300 group-hover:-translate-x-1" /> All services
          </Link>
          <h1 className="mt-4 text-[clamp(2.75rem,1.8rem+3.4vw,4.75rem)] leading-none text-walnut">{service.title}</h1>
          <p className="mt-6 max-w-xl text-lead">{service.description}</p>
          <p className="mt-4 max-w-xl text-[0.9375rem] text-muted-deep">Covers: {service.scope.join(', ').toLowerCase()}.</p>
          <ButtonLink to={enquiry} variant="dark" arrow className="mt-8 w-full sm:w-fit">Request a quote</ButtonLink>
        </div>
        <div className="relative aspect-4/3 lg:aspect-auto">
          <Photo name={service.photo} priority sizes="(min-width: 64rem) 50vw, 100vw" className="absolute inset-0 h-full w-full" />
        </div>
      </header>

      <section className="section shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-title text-walnut">What to decide first</h2>
          <dl className="mt-8 border-t border-line">
            {service.decisions.map((item) => (
              <div key={item.title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr]">
                <dt className="label text-walnut">{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5">
          <ImageReveal className="aspect-4/3 lg:aspect-4/5">
            <Photo name={service.detailPhoto} sizes="(min-width: 64rem) 38vw, 92vw" className="h-full w-full" />
          </ImageReveal>
          <StockNote className="mt-3 text-muted-deep" />
        </div>
      </section>

      <section className="bg-walnut text-cream">
        <div className="shell grid gap-x-16 gap-y-8 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <h2 className="text-title">What to send for a quotation</h2>
            <p className="mt-4 max-w-md text-cream/85">Send whatever you have. Missing details can be worked out later.</p>
            <ButtonLink to={enquiry} arrow className="mt-7 w-full sm:w-fit">Start your enquiry</ButtonLink>
          </div>
          <ul className="border-t border-cream/25 lg:col-span-7">
            {service.send.map((item) => (
              <li key={item} className="flex items-center gap-4 border-b border-cream/25 py-4 text-lead">
                <Check aria-hidden size={20} strokeWidth={1.75} className="shrink-0 text-gold" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label="Other services" className="shell py-12 lg:py-16">
        <h2 className="label text-walnut">Often planned together</h2>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
          {others.map((s) => (
            <li key={s.id}><TextLink to={`/services/${s.id}`} className="text-walnut">{s.title}</TextLink></li>
          ))}
        </ul>
      </nav>
    </article>
  )
}
