import { Photo } from '@/components/common/Photo'
import { ImageReveal } from '@/components/common/Reveal'
import { materials } from '@/data/content'
import { cx } from '@/lib/cx'

const heights = ['lg:h-[34rem]', 'lg:h-[26rem]', 'lg:h-[38rem]', 'lg:h-[30rem]']

/** Laid out like samples stood against a wall: one base line, uneven heights. */
export function Materials() {
  return (
    <section className="section overflow-hidden">
      <div className="shell">
        <h2 className="max-w-4xl text-title text-walnut">The right material is the one that suits how the piece will live</h2>
        <ul className="mt-10 grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:mt-6 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {materials.map((item, i) => (
            <li key={item.title} className="max-sm:grid max-sm:grid-cols-[2fr_3fr] max-sm:gap-x-5 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
              <ImageReveal className={cx('h-52 sm:h-96 lg:self-end', heights[i % heights.length])}>
                <Photo name={item.photo} decorative sizes="(min-width: 64rem) 32vw, (min-width: 40rem) 60vw, 80vw" className="h-full w-full" />
              </ImageReveal>
              <div className="sm:mt-5 lg:mt-0 lg:pt-1">
                <h3 className="text-heading text-walnut">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
