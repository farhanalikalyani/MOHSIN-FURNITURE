import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ButtonAnchor, ButtonLink } from '@/components/common/Button'
import { hasWhatsApp, whatsAppUrl } from '@/lib/contact'

const paths = [
  { to: '/commercial#enquiry', title: 'Start a commercial enquiry', text: 'Plazas, offices, retail and larger developments' },
  { to: '/contact#contact-details', title: 'Contact details', text: 'Phone, WhatsApp, email and shop address' },
]

/** Closing call to action. Each route leads somewhere different. */
export function ProjectCta() {
  return (
    <section className="bg-gold text-ink">
      <div className="shell grid gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="text-title">Have a Project in Mind?</h2>
          <p className="mt-5 max-w-md text-lead">
            Let&rsquo;s discuss your next residential or commercial woodworking project.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/contact#enquiry" variant="dark" arrow className="hover:bg-cream focus-visible:outline-ink max-sm:w-full">Request a Consultation</ButtonLink>
            {hasWhatsApp() && <ButtonAnchor href={whatsAppUrl()} target="_blank" rel="noreferrer" variant="outline" className="focus-visible:outline-ink max-sm:w-full">Message us on WhatsApp</ButtonAnchor>}
          </div>
        </div>
        <ul className="self-center border-t border-ink/30 lg:col-span-7">
          {paths.map((path) => (
            <li key={path.title} className="border-b border-ink/30">
              <Link to={path.to} className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-ink">
                <span>
                  <span className="block font-display text-heading font-medium tracking-[-0.015em]">{path.title}</span>
                  <span className="mt-1 block text-[0.9375rem]">{path.text}</span>
                </span>
                <ArrowRight aria-hidden size={26} strokeWidth={1.25} className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
