import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { SampleTag } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import type { Project } from '@/data/projects'
import { cx } from '@/lib/cx'

type Span = 'wide' | 'narrow' | 'full'
const rhythm: Span[] = ['wide', 'narrow', 'narrow', 'wide', 'full']

/** Repeats wide+narrow, narrow+wide, full. A last card left alone on its row fills it. */
function spanFor(index: number, total: number): Span {
  const position = index % rhythm.length
  const opensRow = position === 0 || position === 2
  return opensRow && index === total - 1 ? 'full' : rhythm[position]
}

const spanClass: Record<Span, string> = { wide: 'lg:col-span-7', narrow: 'lg:col-span-5', full: 'md:col-span-2 lg:col-span-12' }
const spanSizes: Record<Span, string> = {
  wide: '(min-width: 64rem) 54vw, (min-width: 48rem) 45vw, 92vw',
  narrow: '(min-width: 64rem) 38vw, (min-width: 48rem) 45vw, 92vw',
  full: '92vw',
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
      {projects.map((project, i) => {
        const span = spanFor(i, projects.length)
        return (
          <m.li
            key={project.slug}
            data-reveal
            className={spanClass[span]}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -6% 0px' }}
            transition={{ duration: 0.7, ease: [0.22, 0.7, 0.2, 1] }}
          >
            <ProjectCard project={project} sizes={spanSizes[span]} />
          </m.li>
        )
      })}
    </ul>
  )
}

function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <Link to={`/portfolio/${project.slug}`} className="group block">
      <div className="relative h-[clamp(17rem,36vw,34rem)] overflow-hidden bg-walnut">
        <Photo
          name={project.photos[0]}
          sizes={sizes}
          decorative
          className="h-full w-full transition-[scale,opacity] duration-1000 ease-out-soft group-hover:scale-[1.04] group-hover:opacity-85"
        />
        {project.sample && <SampleTag className="absolute left-4 top-4" />}
        <span
          aria-hidden
          className={cx(
            'absolute bottom-0 right-0 grid size-14 translate-y-full place-items-center bg-gold text-ink transition-transform duration-500 ease-out-soft',
            'group-hover:translate-y-0 group-focus-visible:translate-y-0',
          )}
        >
          <ArrowUpRight size={22} strokeWidth={1.5} />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-6">
        <h3 className="text-heading text-walnut">{project.name}</h3>
        <span className="shrink-0 text-sm text-muted-deep">{project.category}</span>
      </div>
      <p className="mt-1 text-[0.9375rem] text-muted-deep">{project.summary}</p>
    </Link>
  )
}
