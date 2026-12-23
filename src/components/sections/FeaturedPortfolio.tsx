import { Link } from 'react-router'
import { TextLink } from '@/components/common/Button'
import { Reveal } from '@/components/common/Reveal'
import { ProjectGrid } from '@/components/portfolio/ProjectGrid'
import { business } from '@/data/business'
import { featuredProjects, projectCategories } from '@/data/projects'

export function FeaturedPortfolio() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-title text-walnut">Selected work</h2>
            {business.showPlaceholderNotices && featuredProjects.some((p) => p.sample) && (
              <p className="mt-4 max-w-lg text-muted-deep">
                These are sample entries with stock photography. They will be replaced with completed Mohsin Furniture projects.
              </p>
            )}
          </div>
          <ul className="flex flex-wrap gap-x-6 lg:col-span-5 lg:justify-end">
            {projectCategories.map((category) => (
              <li key={category}>
                <Link
                  to={`/portfolio?category=${encodeURIComponent(category)}`}
                  className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted-deep underline decoration-line underline-offset-8 transition-colors duration-300 hover:text-walnut hover:decoration-gold"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="mt-10 lg:mt-14">
          <ProjectGrid projects={featuredProjects} />
        </div>
        <TextLink to="/portfolio" className="mt-10 text-walnut">View the full portfolio</TextLink>
      </div>
    </section>
  )
}
