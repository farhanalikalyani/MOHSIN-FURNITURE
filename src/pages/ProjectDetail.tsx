import { useState } from 'react'
import { ArrowLeft, Expand } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ButtonLink, TextLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { Lightbox } from '@/components/portfolio/Lightbox'
import { photoAlt } from '@/data/photos'
import { findProject, projects } from '@/data/projects'
import { cx } from '@/lib/cx'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [open, setOpen] = useState<number | null>(null)
  const project = findProject(slug)
  if (!project) return <NotFound />
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <article>
      <header className="shell animate-rise pb-10 pt-28 lg:pt-36">
        <Link to="/portfolio" className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-walnut">
          <ArrowLeft aria-hidden size={16} className="transition-transform duration-300 group-hover:-translate-x-1" /> All projects
        </Link>
        <h1 className="mt-5 max-w-4xl text-hero text-walnut">{project.name}</h1>
        {project.sample && (
          <p className="mt-6 max-w-2xl border-l-2 border-gold pl-4 text-[0.9375rem]">
            <strong>Sample entry.</strong> The photographs are stock images and do not show work by Mohsin Furniture.
          </p>
        )}
      </header>

      <div className="shell grid gap-4 md:grid-cols-2 lg:gap-6">
        {project.photos.map((photo, i) => (
          <button
            key={photo}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Enlarge photo: ${photoAlt[photo]}`}
            className={cx('group relative block w-full overflow-hidden', (i === 0 || (i === project.photos.length - 1 && i % 2 === 1)) && 'md:col-span-2')}
          >
            {i === 0 ? (
              <Photo name={photo} priority sizes="92vw" className="max-h-[80svh] w-full" />
            ) : (
              <ImageReveal>
                <Photo name={photo} sizes={i % 2 === 1 && i === project.photos.length - 1 ? '92vw' : '(min-width: 48rem) 45vw, 92vw'} className="aspect-3/2 w-full" />
              </ImageReveal>
            )}
            <span aria-hidden className="absolute bottom-0 right-0 grid size-12 place-items-center bg-ink/75 text-cream transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
              <Expand size={18} strokeWidth={1.5} />
            </span>
          </button>
        ))}
      </div>

      <div className="shell grid gap-x-16 gap-y-10 py-14 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <h2 className="text-title text-walnut">{project.summary}</h2>
          <p className="mt-6 max-w-2xl text-lead">{project.description}</p>
          <ButtonLink to={`/${project.category === 'Commercial' ? 'commercial' : 'contact'}?project=${project.slug}#enquiry`} variant="dark" arrow className="mt-8">Discuss a similar project</ButtonLink>
        </div>
        <dl className="border-t border-line lg:col-span-5 lg:col-start-8">
          {[{ label: 'Category', value: project.category }, ...project.details].map((item) => (
            <div key={item.label} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-line py-4 text-[0.9375rem]">
              <dt className="text-muted-deep">{item.label}</dt>
              <dd className="font-semibold text-walnut">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <nav aria-label="Next project" className="border-t border-line bg-white">
        <div className="shell flex flex-col justify-between gap-3 py-10 sm:flex-row sm:items-center">
          <p className="font-display text-heading text-walnut">Next: {next.name}</p>
          <TextLink to={`/portfolio/${next.slug}`} className="text-walnut">View project</TextLink>
        </div>
      </nav>
      <Lightbox photos={project.photos} index={open} onChange={setOpen} />
    </article>
  )
}
