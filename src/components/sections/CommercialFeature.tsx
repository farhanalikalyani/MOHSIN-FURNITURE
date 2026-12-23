import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ButtonLink } from '@/components/common/Button'
import { Photo } from '@/components/common/Photo'
import { commercialRoles } from '@/data/content'

/** Full-width architecture, then a direct route for each kind of commercial client. */
export function CommercialFeature() {
  return (
    <section className="border-b border-line bg-white">
      <Photo name="lift-lobby" sizes="100vw" className="h-[clamp(20rem,62vw,54rem)] max-h-[92svh] w-full object-[50%_60%]" />
      <div className="shell grid gap-x-16 gap-y-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <h2 className="text-[clamp(2.5rem,1.7rem+3.4vw,4.75rem)] leading-none text-walnut">Built for Bigger Visions.</h2>
          <p className="mt-6 max-w-lg text-lead">Woodwork for plazas, offices and retail, planned with the people who design, build and own them. Start from drawings, or from a space and an idea.</p>
          <ButtonLink to="/commercial#enquiry" variant="dark" arrow className="mt-8 max-sm:w-full">Discuss a Commercial Project</ButtonLink>
        </div>
        <ul className="grid content-start border-t border-line sm:grid-cols-2 sm:gap-x-8 lg:col-span-6">
          {commercialRoles.map((role) => (
            <li key={role.id} className="border-b border-line">
              <Link to={`/commercial?role=${role.id}#roles`} className="group flex min-h-16 items-center justify-between gap-4 py-3">
                <span className="label text-walnut">{role.title}</span>
                <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="text-gold-deep transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
