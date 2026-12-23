import { useSearchParams } from 'react-router'
import { ProjectCta } from '@/components/sections/ProjectCta'
import { PageIntro } from '@/components/sections/PageIntro'
import { ProjectGrid } from '@/components/portfolio/ProjectGrid'
import { business } from '@/data/business'
import { projectCategories, projects, type ProjectCategory } from '@/data/projects'
import { useHydrated } from '@/hooks/useHydrated'
import { cx } from '@/lib/cx'

export default function Portfolio() {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const requested = hydrated ? params.get('category') : null
  const active = projectCategories.find((c) => c === requested) ?? null
  const shown = active ? projects.filter((p) => p.category === active) : projects
  const choose = (category: ProjectCategory | null) => setParams(category ? { category } : {}, { replace: true, preventScrollReset: true })

  return (
    <>
      <PageIntro
        title="Portfolio"
        text={
          business.showPlaceholderNotices
            ? 'A preview of how completed work will be presented. Every entry below is a sample with stock photography, ready to be replaced with genuine Mohsin Furniture projects.'
            : 'Furniture, fitted joinery and architectural woodwork for homes and commercial spaces.'
        }
      />
      <section className="shell pb-[clamp(4rem,7.5vw,7.5rem)]" aria-labelledby="projects-title">
        <h2 id="projects-title" className="sr-only">Projects</h2>
        <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2 border-t border-line pt-6">
          {[null, ...projectCategories].map((category) => (
            <button
              key={category ?? 'all'}
              type="button"
              aria-pressed={active === category}
              onClick={() => choose(category)}
              className={cx(
                'min-h-11 border px-4 text-[0.9375rem] font-semibold transition-colors duration-300',
                active === category ? 'border-walnut bg-walnut text-cream' : 'border-line text-walnut hover:border-walnut',
              )}
            >
              {category ?? 'All'}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length} projects shown</p>
        {shown.length ? (
          <ProjectGrid key={active ?? 'all'} projects={shown} />
        ) : (
          <p className="py-16 text-center text-muted-deep">No projects in this category yet.</p>
        )}
      </section>
      <ProjectCta />
    </>
  )
}
