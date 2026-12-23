import { ButtonLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { Reveal } from '@/components/common/Reveal'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <Photo name="timber-chair" sizes="100vw" decorative className="absolute inset-0 h-full w-full object-[70%_50%]" />
      <div aria-hidden className="absolute inset-0 bg-ink/55" />
      <Reveal className="shell section relative">
        <h2 className="text-title">Have a Project in Mind?</h2>
        <p className="mt-5 max-w-xl text-[1.0625rem] text-cream/90">
          Whether you&rsquo;re planning a custom furniture piece or a larger commercial project, let&rsquo;s discuss your requirements.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/contact#enquiry" arrow>Request a Quote</ButtonLink>
          <ButtonLink to="/contact" variant="outline-light">Contact Us</ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
