import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { ButtonLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { business } from '@/data/business'
import { featuredProjects } from '@/data/projects'
import { cx } from '@/lib/cx'

const arrow = 'grid size-12 place-items-center border border-walnut/40 text-walnut transition-colors duration-300 enabled:hover:bg-walnut enabled:hover:text-cream disabled:opacity-35'

/** Projects run off the edge of the screen at one shared height. Swipe, scroll or use the arrows. */
export function WorkStrip() {
  const strip = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const node = strip.current
    if (!node) return
    const update = () => setEdge({ start: node.scrollLeft < 8, end: node.scrollLeft > node.scrollWidth - node.clientWidth - 8 })
    update()
    node.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      node.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const move = (direction: 1 | -1) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.current?.scrollBy({ left: direction * strip.current.clientWidth * 0.6, behavior: calm ? 'instant' : 'smooth' })
  }

  return (
    <section aria-labelledby="work-title" className="section overflow-hidden">
      <div className="shell flex items-end justify-between gap-8">
        <div>
          <h2 id="work-title" className="text-title text-walnut">Selected work</h2>
          {business.showPlaceholderNotices && featuredProjects.some((p) => p.sample) && (
            <p className="mt-2 text-muted-deep">Demonstration projects with stock photography, until genuine work is added.</p>
          )}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" aria-label="Previous projects" disabled={edge.start} onClick={() => move(-1)} className={arrow}>
            <ChevronLeft aria-hidden size={22} strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Next projects" disabled={edge.end} onClick={() => move(1)} className={arrow}>
            <ChevronRight aria-hidden size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <ul
        ref={strip}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pb-1 [scroll-padding-inline:var(--gutter)] lg:mt-10 lg:gap-6"
      >
        {featuredProjects.map((project, i) => (
          <li key={project.slug} className={cx('shrink-0 snap-start', i % 2 === 0 ? 'w-[82vw] sm:w-[62vw] lg:w-[52rem]' : 'w-[70vw] sm:w-[40vw] lg:w-[27rem]')}>
            <Link to={`/portfolio/${project.slug}`} className="group block outline-offset-[-4px]">
              <span className="block h-[clamp(20rem,44vw,34rem)] max-h-[68svh] overflow-hidden bg-walnut">
                <Photo
                  name={project.photos[0]}
                  decorative
                  sizes={i % 2 === 0 ? '(min-width: 64rem) 52rem, (min-width: 40rem) 62vw, 82vw' : '(min-width: 64rem) 34rem, (min-width: 40rem) 50vw, 90vw'}
                  className="h-full w-full transition-[scale] duration-1000 ease-out-soft group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-4 block text-sm text-muted-deep">{project.category}{project.sample && ', demonstration'}</span>
              <h3 className="mt-1 text-heading text-walnut">{project.name}</h3>
              <span className="mt-1.5 block max-w-xl text-[0.9375rem] leading-normal text-muted-deep">{project.summary}</span>
              <span className="mt-3 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-walnut">
                <span className="border-b border-current/35 pb-0.5 transition-colors duration-300 group-hover:border-current">View project</span>
                <ArrowRight aria-hidden size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="shell mt-8">
        <ButtonLink to="/portfolio" variant="outline" arrow className="max-sm:w-full">View the full portfolio</ButtonLink>
      </div>
    </section>
  )
}
