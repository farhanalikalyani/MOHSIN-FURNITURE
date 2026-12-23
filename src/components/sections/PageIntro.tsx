import type { ReactNode } from 'react'

/** Type-led opening for inner pages. */
export function PageIntro({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="shell animate-rise pb-12 pt-28 lg:pb-16 lg:pt-40">
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-hero text-walnut lg:col-span-7">{title}</h1>
        <p className="max-w-xl text-lead lg:col-span-5 lg:pb-1.5">{text}</p>
      </div>
      {children}
    </section>
  )
}
