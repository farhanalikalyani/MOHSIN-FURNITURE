import { TextLink } from '@/components/common/Button'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { PageIntro } from '@/components/sections/PageIntro'
import { ProjectCta } from '@/components/sections/ProjectCta'

const principles = [
  { title: 'Measure before promising', text: 'We look at the space and the use first. A design that ignores either will not last, however good it looks in a drawing.' },
  { title: 'Choose material for the job', text: 'A kitchen, a front door and a reception counter live very different lives. Timber, board, hardware and finish are chosen to match.' },
  { title: 'Build the hidden parts properly', text: 'Joints, backs, runners and fixings decide how a piece ages. They get the same attention as the face.' },
  { title: 'Keep you informed', text: 'You should know what has been agreed, what is being made and what comes next, without having to ask.' },
]

export default function About() {
  return (
    <>
      <PageIntro
        title="Carpenters first."
        text="Mohsin Furniture is an established carpentry and furniture business, building for homes and commercial spaces for more than 15 years."
      />
      <Photo name="workshop-bench" priority sizes="100vw" className="h-[clamp(18rem,50vw,44rem)] w-full" />
      <StockNote className="shell mt-3 text-muted-deep" />

      <section className="section shell grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <h2 className="text-title text-walnut lg:col-span-6">Experience in this trade is practical</h2>
        <div className="space-y-5 text-lead lg:col-span-6">
          <p>
            It is knowing how a timber will move with the seasons, where a wall is likely to be out of line, and which detail will still look right after years of use.
          </p>
          <p>
            Customers come to us with different needs, from one piece of furniture to the woodwork for a building. Each starts the same way: with a conversation about what the work has to do.
          </p>
          <div className="flex flex-wrap gap-x-8">
            <TextLink to="/process" className="text-walnut">See how a project runs</TextLink>
            <TextLink to="/commercial" className="text-walnut">Commercial projects</TextLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white lg:grid lg:grid-cols-[5fr_7fr]">
        <ImageReveal className="aspect-4/3 lg:relative lg:aspect-auto">
          <Photo name="door-handle-detail" sizes="(min-width: 64rem) 42vw, 100vw" className="h-full w-full lg:absolute lg:inset-0" />
        </ImageReveal>
        <div className="px-[clamp(1.25rem,4.5vw,4.5rem)] py-14 lg:py-24 lg:pr-(--gutter)">
          <h2 className="text-title text-walnut">What good craftsmanship means to us</h2>
          <dl className="mt-8 border-t border-line">
            {principles.map((item) => (
              <div key={item.title} className="border-b border-line py-5">
                <dt className="label text-walnut">{item.title}</dt>
                <dd className="mt-1 max-w-2xl">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ProjectCta />
    </>
  )
}
