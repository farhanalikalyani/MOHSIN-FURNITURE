import { TextLink } from '@/components/common/Button'
import { StageDrawing } from '@/components/common/Drawing'
import { processStages } from '@/data/content'

/** Four drawings of the same sideboard standing on one continuous floor line. */
export function ProcessLine() {
  return (
    <section className="section shell">
      <h2 className="max-w-3xl text-title text-walnut">Every piece goes from sketch to drawing to workshop to room</h2>
      <ol className="mt-8 grid sm:grid-cols-2 sm:gap-y-10 lg:mt-12 lg:grid-cols-4">
        {processStages.map((stage, i) => (
          <li key={stage.title} className="grid grid-cols-[7.5rem_1fr] items-center gap-x-5 border-b border-line py-5 sm:block sm:border-0 sm:py-0">
            <StageDrawing stage={i} className="w-full text-walnut" />
            <div className="sm:mt-5 sm:pr-8">
              <h3 className="label text-walnut">{i + 1}. {stage.title}</h3>
              <p className="mt-1 text-[0.9375rem] leading-normal text-muted-deep">{stage.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <TextLink to="/process" className="mt-6 text-walnut lg:mt-8">What happens at each stage</TextLink>
    </section>
  )
}
