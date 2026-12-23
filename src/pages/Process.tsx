import { StageDrawing } from '@/components/common/Drawing'
import { Reveal } from '@/components/common/Reveal'
import { FinalCta } from '@/components/sections/FinalCta'
import { PlainHero } from '@/components/sections/ImageHero'
import { processStages } from '@/data/content'
import { cx } from '@/lib/cx'

export default function Process() {
  return (
    <>
      <PlainHero
        title="From a rough sketch to a finished piece"
        text="Every project moves through four stages. You always know which one you are in, what we are doing, and what we need from you."
      />
      <ol className="border-t border-line">
        {processStages.map((stage, i) => (
          <li key={stage.title} className={cx('border-b border-line', i % 2 === 1 && 'bg-white')}>
            <div className="shell grid items-center gap-x-16 gap-y-8 py-14 lg:grid-cols-12 lg:py-20">
              <div className="lg:col-span-6">
                <StageDrawing stage={i} className="mx-auto w-full max-w-xl text-walnut" />
              </div>
              <Reveal className="lg:col-span-6">
                <h2 className="text-title text-walnut">{i + 1}. {stage.title}</h2>
                <p className="mt-5 max-w-xl text-[1.0625rem]">{stage.detail}</p>
                <dl className="mt-7 grid max-w-xl gap-6 border-t border-line pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-walnut">What we need from you</dt>
                    <dd className="mt-1 text-[0.9375rem] text-muted-deep">{stage.yourPart}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-walnut">What you have at the end</dt>
                    <dd className="mt-1 text-[0.9375rem] text-muted-deep">{stage.outcome}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
      <FinalCta />
    </>
  )
}
