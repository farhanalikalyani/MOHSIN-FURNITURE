import { useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ButtonLink } from '@/components/common/Button'
import { Comparison } from '@/components/common/Comparison'
import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { Lightbox } from '@/components/portfolio/Lightbox'
import { photoAlt, type PhotoName } from '@/data/photos'
import { findProject, projects } from '@/data/projects'
import { findService } from '@/data/services'
import { cx } from '@/lib/cx'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [open, setOpen] = useState<number | null>(null)
  const project = findProject(slug)
  if (!project) return <NotFound />
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const [cover, ...more] = project.photos
  const services = project.services.map(findService).filter((s) => s !== undefined)
  const facts = [
    { label: 'Category', value: project.category },
    ...(project.location ? [{ label: 'Location', value: project.location }] : []),
    ...(project.scope ? [{ label: 'Scope', value: project.scope }] : []),
    ...project.details,
  ]
  const enquiry = `/${project.category === 'Commercial' ? 'commercial' : 'contact'}?project=${project.slug}#enquiry`

  const enlarge = (photo: PhotoName, className: string, picture: ReactNode) => (
    <button key={photo} type="button" onClick={() => setOpen(project.photos.indexOf(photo))} aria-label={`Enlarge photo: ${photoAlt[photo]}`} className={cx('group relative block w-full overflow-hidden', className)}>
      {picture}
      <span aria-hidden className="absolute bottom-0 right-0 grid size-12 place-items-center bg-ink/75 text-cream transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
        <Expand size={18} strokeWidth={1.5} />
      </span>
    </button>
  )

  return (
    <article key={project.slug}>
      <header className="shell animate-rise pb-9 pt-24 lg:pt-32">
        <Link to="/portfolio" className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-walnut">
          <ArrowLeft aria-hidden size={16} className="transition-transform duration-300 group-hover:-translate-x-1" /> All projects
        </Link>
        <h1 className="mt-3 max-w-5xl text-hero text-walnut">{project.name}</h1>
        {project.sample && (
          <p className="mt-6 max-w-2xl border-l-2 border-gold pl-4 text-[0.9375rem]">
            <strong>Demonstration project.</strong> The photographs are stock images and do not show work by Mohsin Furniture.
          </p>
        )}
      </header>
      {enlarge(cover, '', <Photo name={cover} priority sizes="100vw" className="h-[clamp(18rem,60vw,54rem)] max-h-[88svh] w-full" />)}

      <div className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-title text-walnut">{project.summary}</h2>
          <p className="mt-6 max-w-2xl text-lead">{project.description}</p>
          <ButtonLink to={enquiry} variant="dark" arrow className="mt-8 max-sm:w-full">Discuss a similar project</ButtonLink>
        </div>
        <dl className="self-start border-t border-line lg:col-span-5">
          {facts.map((item) => (
            <div key={item.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-4 text-[0.9375rem]">
              <dt className="text-muted-deep">{item.label}</dt>
              <dd className="font-semibold text-walnut">{item.value}</dd>
            </div>
          ))}
          {services.length > 0 && (
            <div className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-4 text-[0.9375rem]">
              <dt className="text-muted-deep">{project.sample ? 'Related services' : 'Services provided'}</dt>
              <dd className="-my-2 flex flex-col items-start font-semibold text-walnut">
                {services.map((service) => (
                  <Link key={service.id} to={`/services/${service.id}`} className="py-2 underline decoration-gold decoration-1 underline-offset-4 transition-colors duration-300 hover:text-gold-deep">{service.title}</Link>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {project.comparison && (
        <section aria-labelledby="comparison-title" className="shell pb-[clamp(4rem,7.5vw,7.5rem)]">
          <h2 id="comparison-title" className="mb-7 text-title text-walnut">
            {project.comparison.beforeLabel} and {project.comparison.afterLabel.toLowerCase()}
          </h2>
          <Comparison data={project.comparison} sizes="(min-width: 90rem) 81rem, 92vw" className="aspect-4/5 sm:aspect-3/2" />
        </section>
      )}

      {more.length > 0 && (
        <div className="grid gap-4 pb-[clamp(4rem,7.5vw,7.5rem)] md:grid-cols-2 lg:gap-6">
          {more.map((photo, i) => {
            const alone = i === more.length - 1 && i % 2 === 0
            return enlarge(
              photo,
              alone ? 'md:col-span-2' : '',
              <ImageReveal>
                <Photo name={photo} sizes={alone ? '100vw' : '(min-width: 48rem) 50vw, 100vw'} className={cx('w-full', alone ? 'aspect-3/2 md:aspect-2/1' : 'aspect-3/2')} />
              </ImageReveal>,
            )
          })}
        </div>
      )}

      <nav aria-label="Next project" className="bg-ink text-cream">
        <Link to={`/portfolio/${next.slug}`} className="group grid sm:grid-cols-2">
          <span className="block overflow-hidden"><Photo name={next.photos[0]} decorative sizes="(min-width: 40rem) 50vw, 100vw" className="h-60 w-full transition-[scale] duration-1000 ease-out-soft group-hover:scale-[1.03] lg:h-96" /></span>
          <span className="flex items-center justify-between gap-6 px-[clamp(1.25rem,4.5vw,4.5rem)] py-10">
            <span>
              <span className="block text-cream/75">Next project</span>
              <span className="mt-1 block font-display text-title font-medium">{next.name}</span>
            </span>
            <ArrowRight aria-hidden size={28} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-2" />
          </span>
        </Link>
      </nav>
      <Lightbox photos={project.photos} index={open} onChange={setOpen} />
    </article>
  )
}
