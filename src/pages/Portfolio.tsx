import { useSearchParams } from 'react-router'
import { ProjectGrid } from '@/components/portfolio/ProjectGrid'
import { PageIntro } from '@/components/sections/PageIntro'
import { ProjectCta } from '@/components/sections/ProjectCta'
import { projectCategories, projects, type ProjectCategory } from '@/data/projects'
import { useHydrated } from '@/hooks/useHydrated'
import { cx } from '@/lib/cx'

const hasCompleted = projects.some((p) => !p.sample)

export default function Portfolio() {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const requested = hydrated ? params.get('category') : null
  const active = projectCategories.find((c) => c === requested) ?? null
  const inCategory = (category: ProjectCategory | null) => (category ? projects.filter((p) => p.category === category) : projects)
  const shown = inCategory(active)
  const completed = shown.filter((p) => !p.sample)
  const demonstrations = shown.filter((p) => p.sample)
  const choose = (category: ProjectCategory | null) => setParams(category ? { category } : {}, { replace: true, preventScrollReset: true })

  return (
    <>
      <PageIntro
        title="Portfolio"
        text={
          hasCompleted
            ? 'Furniture, fitted joinery and architectural woodwork for homes and commercial spaces.'
            : 'These are demonstration projects with stock photography. They show how completed work will be presented, and none of them were made by Mohsin Furniture.'
        }
      />
      <div className="shell pb-[clamp(4rem,7.5vw,7.5rem)]">
        <div role="group" aria-label="Filter by category" className="mb-8 flex flex-wrap gap-x-7 border-y border-line lg:mb-12 lg:gap-x-10">
          {[null, ...projectCategories].map((category) => (
            <button
              key={category ?? 'all'}
              type="button"
              aria-pressed={active === category}
              onClick={() => choose(category)}
              className={cx(
                '-mb-px min-h-12 border-b-2 font-semibold transition-colors duration-300 lg:min-h-14',
                active === category ? 'border-gold-deep text-walnut' : 'border-transparent text-muted-deep hover:text-walnut',
              )}
            >
              {category ?? 'All'}<span className="ml-1.5 text-sm font-normal">{inCategory(category).length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length} projects shown</p>

        {completed.length > 0 && (
          <section aria-labelledby="completed-title">
            <h2 id="completed-title" className="sr-only">Completed projects</h2>
            <ProjectGrid key={active ?? 'all'} projects={completed} />
          </section>
        )}
        {demonstrations.length > 0 && (
          <section aria-labelledby="demonstration-title" className={cx(completed.length > 0 && 'mt-20 border-t border-line pt-12')}>
            <h2 id="demonstration-title" className={hasCompleted ? 'mb-8 text-title text-walnut' : 'sr-only'}>Demonstration projects</h2>
            {hasCompleted && <p className="-mt-4 mb-8 text-muted-deep">Stock photography, not work by Mohsin Furniture.</p>}
            <ProjectGrid key={active ?? 'all'} projects={demonstrations} />
          </section>
        )}
        {!shown.length && <p className="py-16 text-center text-muted-deep">No projects in this category yet.</p>}
      </div>
      <ProjectCta />
    </>
  )
}
