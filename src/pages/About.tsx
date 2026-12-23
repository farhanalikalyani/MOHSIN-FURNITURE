import { TextLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { ImageReveal, Reveal } from '@/components/common/Reveal'
import { FinalCta } from '@/components/sections/FinalCta'
import { ImageHero } from '@/components/sections/ImageHero'
import { business } from '@/data/business'

const principles = [
  { title: 'Measure before promising', text: 'We look at the space and the use first. A design that ignores either will not last, however good it looks in a drawing.' },
  { title: 'Choose material for the job', text: 'A kitchen, a front door and a reception counter live very different lives. Timber, board, hardware and finish are chosen to match.' },
  { title: 'Build the hidden parts properly', text: 'Joints, backs, runners and fixings decide how a piece ages. They get the same attention as the face.' },
  { title: 'Keep you informed', text: 'You should know what has been agreed, what is being made and what comes next, without having to ask.' },
]

export default function About() {
  return (
    <>
      <ImageHero
        photo="workshop-bench"
        title="Carpenters first."
        text="Mohsin Furniture is an established carpentry and furniture business, building for homes and commercial spaces for more than 15 years."
      />

      <section className="section shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-title text-walnut">A physical workshop, now easier to reach</h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-[1.0625rem] lg:col-span-6 lg:col-start-7">
          <p>
            Mohsin Furniture is a physical carpentry and furniture business. Customers come to us with different needs, from a single piece of furniture to fitted woodwork, and each one starts the same way: with a conversation about what the work has to do.
          </p>
          <p>
            This website opens that conversation to more people. Homeowners planning a single piece, and architects, developers and plaza owners planning many, can now see how we work and send us their requirements directly.
          </p>
          <TextLink to="/process" className="text-walnut">See how a project runs</TextLink>
        </Reveal>
      </section>

      <section className="border-y border-line bg-white">
        <div className="shell grid items-stretch gap-x-16 lg:grid-cols-12">
          <div className="py-14 lg:col-span-6 lg:py-28">
            <Reveal>
              <p className="font-display text-[clamp(5.5rem,12vw,10rem)] font-medium leading-[0.85] tracking-[-0.04em] text-gold-deep [font-variant-numeric:lining-nums]">
                {business.experienceYears}
              </p>
              <h2 className="mt-3 text-title text-walnut">Years of Experience</h2>
              <p className="mt-6 max-w-lg text-[1.0625rem]">
                Experience in this trade is practical. It is knowing how a timber will move with the seasons, where a wall is likely to be out of line, and which detail will still look right after years of use.
              </p>
            </Reveal>
          </div>
          <div className="pb-14 lg:col-span-6 lg:py-0">
            <ImageReveal className="aspect-4/3 lg:aspect-auto lg:h-full lg:max-h-[46rem]">
              <Photo name="door-handle-detail" sizes="(min-width: 64rem) 46vw, 92vw" className="h-full w-full" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="section shell">
        <Reveal>
          <h2 className="max-w-3xl text-title text-walnut">What good craftsmanship means to us</h2>
        </Reveal>
        <Reveal className="mt-10 lg:mt-14">
          <dl className="border-t border-line">
            {principles.map((item) => (
              <div key={item.title} className="grid gap-x-16 gap-y-2 border-b border-line py-7 lg:grid-cols-12 lg:py-9">
                <dt className="font-display text-heading font-medium text-walnut lg:col-span-5">{item.title}</dt>
                <dd className="max-w-2xl lg:col-span-7">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="shell pb-[clamp(4.5rem,9vw,9rem)]">
        <Reveal>
          <h2 className="max-w-3xl text-title text-walnut">One workshop, two kinds of client</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-14">
          {([
            { photo: 'living-panelling', title: 'For homes', to: '/services', link: 'Explore our services', text: 'Furniture, kitchens, wardrobes and doors planned with the people who will live with them, whether that is one piece or a whole house.' },
            { photo: 'office-1', title: 'For commercial spaces', to: '/commercial', link: 'Commercial projects', text: 'Receptions, offices, shops and shared areas, coordinated with architects, contractors and building owners.' },
          ] as const).map((side) => (
            <div key={side.title}>
              <ImageReveal className="aspect-4/3">
                <Photo name={side.photo} sizes="(min-width: 48rem) 45vw, 92vw" className="h-full w-full" />
              </ImageReveal>
              <h3 className="mt-6 text-heading text-walnut">{side.title}</h3>
              <p className="mt-2 max-w-lg">{side.text}</p>
              <TextLink to={side.to} className="mt-3 text-walnut">{side.link}</TextLink>
            </div>
          ))}
        </div>
        <StockNote className="mt-6 text-muted-deep" />
      </section>

      <FinalCta />
    </>
  )
}
