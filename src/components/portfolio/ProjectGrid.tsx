import { m } from 'framer-motion'
import { Link } from 'react-router'
import { SampleTag } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import type { Project } from '@/data/projects'
import { cx } from '@/lib/cx'

type Shape = 'full' | 'wide' | 'tall'
const rhythm: Shape[] = ['full', 'wide', 'tall', 'tall', 'wide']

/** Full, wide+tall, tall+wide, repeated. A last project left alone on its row fills it. */
function shapeFor(index: number, total: number): Shape {
  const position = index % rhythm.length
  const opensRow = position === 1 || position === 3
  return opensRow && index === total - 1 ? 'full' : rhythm[position]
}

const shapes: Record<Shape, { item: string; frame: string; sizes: string }> = {
  full: { item: 'md:col-span-12', frame: 'aspect-4/3 md:aspect-2/1', sizes: '(min-width: 90rem) 81rem, 92vw' },
  wide: { item: 'md:col-span-7', frame: 'aspect-4/3', sizes: '(min-width: 48rem) 54vw, 92vw' },
  tall: { item: 'md:col-span-5', frame: 'aspect-4/3 md:aspect-4/5', sizes: '(min-width: 48rem) 60vw, 92vw' },
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12 md:items-end lg:gap-y-20">
      {projects.map((project, i) => {
        const shape = shapes[shapeFor(i, projects.length)]
        return (
          <m.li
            key={project.slug}
            data-reveal
            className={shape.item}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -6% 0px' }}
            transition={{ duration: 0.7, ease: [0.22, 0.7, 0.2, 1] }}
          >
            <Link to={`/portfolio/${project.slug}`} className="group block">
              <span className={cx('relative block overflow-hidden bg-walnut', shape.frame)}>
                <Photo
                  name={project.photos[0]}
                  sizes={shape.sizes}
                  decorative
                  className="h-full w-full transition-[scale] duration-1000 ease-out-soft group-hover:scale-[1.03]"
                />
                {project.sample && <SampleTag className="absolute left-0 top-0" />}
              </span>
              <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-heading text-walnut underline decoration-transparent decoration-1 underline-offset-8 transition-colors duration-300 group-hover:decoration-gold">{project.name}</h3>
                <span className="text-sm text-muted-deep">{project.category}</span>
              </span>
              <span className="mt-1 block max-w-2xl text-[0.9375rem] text-muted-deep">{project.summary}</span>
            </Link>
          </m.li>
        )
      })}
    </ul>
  )
}
