import { TextLink } from '@/components/common/Button'
import { StageDrawing } from '@/components/common/Drawing'
import { Reveal } from '@/components/common/Reveal'
import { processStages } from '@/data/content'

export function ProcessOverview() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="flex flex-col justify-between gap-x-10 gap-y-4 sm:flex-row sm:items-end">
          <h2 className="max-w-2xl text-title text-walnut">One piece, four stages</h2>
          <TextLink to="/process" className="shrink-0 text-walnut">Our process in detail</TextLink>
        </Reveal>
        <ol className="mt-10 grid border-t border-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {processStages.map((stage, i) => (
            <li
              key={stage.title}
              className="border-b border-line py-8 sm:px-7 sm:odd:border-r sm:odd:pl-0 lg:border-b-0 lg:border-r lg:odd:pl-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <StageDrawing stage={i} className="w-full max-w-80 text-walnut" />
              <h3 className="mt-7 text-heading text-walnut">
                {i + 1}. {stage.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-muted-deep">{stage.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
