import { ButtonLink } from '@/components/common/Button'

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center pb-20 pt-36">
      <h1 className="max-w-3xl text-hero text-walnut">This page isn&rsquo;t here</h1>
      <p className="mt-6 max-w-xl text-[1.0625rem]">The link may be old or mistyped. The portfolio and services are good places to pick up again.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/" variant="dark" arrow>Back to home</ButtonLink>
        <ButtonLink to="/portfolio" variant="outline">View portfolio</ButtonLink>
      </div>
    </section>
  )
}
