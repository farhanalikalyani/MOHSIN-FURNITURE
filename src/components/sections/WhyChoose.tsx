import { Photo } from '@/components/common/Photo'
import { ImageReveal, Reveal } from '@/components/common/Reveal'
import { reasons } from '@/data/content'

export function WhyChoose() {
  return (
    <section className="bg-walnut text-cream lg:grid lg:grid-cols-[2fr_3fr]">
      <ImageReveal className="relative aspect-4/3 lg:aspect-auto">
        <Photo name="door-panel-detail" sizes="(min-width: 64rem) 40vw, 100vw" className="h-full w-full lg:absolute lg:inset-0" />
      </ImageReveal>
      <div className="section px-[clamp(1.25rem,4.5vw,4.5rem)]">
        <Reveal>
          <h2 className="max-w-xl text-title">Why choose Mohsin Furniture?</h2>
        </Reveal>
        <ul className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <li key={reason.title}>
              <Reveal delay={(i % 2) * 0.08}>
                <h3 className="text-heading text-gold">{reason.title}</h3>
                <p className="mt-2 text-cream/80">{reason.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
