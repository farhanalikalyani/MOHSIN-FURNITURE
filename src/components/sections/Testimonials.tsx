import { testimonials } from '@/data/testimonials'

/** Stays off the page until genuine reviews are added in src/data/testimonials.ts. */
export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="section shell">
      <h2 className="text-title text-walnut">What customers say</h2>
      <ul className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {testimonials.map((item) => (
          <li key={item.name + item.quote}>
            <figure className="border-t border-line pt-6">
              <blockquote className="font-display text-heading font-medium text-walnut">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-[0.9375rem]"><span className="font-semibold">{item.name}</span>, {item.context}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
