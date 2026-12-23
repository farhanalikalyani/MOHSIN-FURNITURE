import { TextLink } from '@/components/common/Button'
import { Comparison } from '@/components/common/Comparison'
import { processStages } from '@/data/content'
import { projects } from '@/data/projects'

export function ProcessFeature() {
  // The heading is about drawings, so only a drawing comparison belongs here
  const comparison = projects.find((project) => project.comparison?.beforeLabel === 'Drawing')?.comparison
  return (
    <section className="border-t border-line bg-white">
      <div className="shell section">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
          <h2 className="max-w-2xl text-title text-walnut">Decided on paper, then built</h2>
          <p className="max-w-md">Changes are easy on a drawing and costly in timber.{comparison && ' Drag the divider to move from one to the other.'}</p>
        </div>
        {comparison && (
          <div className="mt-8 lg:mt-12">
            <Comparison data={comparison} sizes="(min-width: 90rem) 81rem, 92vw" className="aspect-4/5 sm:aspect-16/9" />
          </div>
        )}
        <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {processStages.map((stage, i) => (
            <li key={stage.title} className="border-t border-walnut pt-4">
              <h3 className="label text-walnut">{i + 1}. {stage.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted-deep">{stage.summary}</p>
            </li>
          ))}
        </ol>
        <TextLink to="/process" className="mt-7 text-walnut">What happens at each stage</TextLink>
      </div>
    </section>
  )
}
