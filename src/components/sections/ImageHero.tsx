import type { ReactNode } from 'react'
import { StockNote } from '@/components/common/Notices'
import { Photo } from '@/components/common/Photo'
import type { PhotoName } from '@/data/photos'
import { cx } from '@/lib/cx'

/** Opening image for inner pages that start on a photograph. */
export function ImageHero({ photo, title, text, children, imageClass }: { photo: PhotoName; title: string; text: string; children?: ReactNode; imageClass?: string }) {
  return (
    <section className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden bg-ink text-cream">
      <Photo name={photo} sizes="100vw" priority className={cx('absolute inset-0 h-full w-full animate-settle', imageClass)} />
      <div aria-hidden className="absolute inset-0 bg-ink/30" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 via-50% to-ink/30" />
      <div className="shell relative animate-rise pb-12 pt-36 lg:pb-16">
        <h1 className="max-w-4xl text-hero">{title}</h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] text-cream/90">{text}</p>
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
        <StockNote className="mt-6 text-cream/75" />
      </div>
    </section>
  )
}

/** Type-led opening for pages where the content itself should start quickly. */
export function PlainHero({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="shell animate-rise pb-12 pt-32 lg:pb-16 lg:pt-44">
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-hero text-walnut lg:col-span-7">{title}</h1>
        <p className="max-w-xl text-[1.0625rem] lg:col-span-5 lg:pb-2">{text}</p>
      </div>
      {children}
    </section>
  )
}
