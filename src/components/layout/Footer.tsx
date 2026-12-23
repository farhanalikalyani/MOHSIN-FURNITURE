import { Link } from 'react-router'
import { Logo } from '@/components/common/Logo'
import { Pending } from '@/components/common/Notices'
import { business } from '@/data/business'
import { footerNav } from '@/data/navigation'
import { services } from '@/data/services'
import { cx } from '@/lib/cx'
import { fullAddress, hasWhatsApp, phoneUrl, whatsAppUrl } from '@/lib/contact'

const linkClass = 'inline-block py-1.5 text-cream/75 transition-colors duration-300 hover:text-cream'

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-ink text-cream">
      <div className="shell grid gap-x-10 grid-cols-2 gap-y-10 pb-12 pt-14 lg:pt-20 lg:grid-cols-[1.5fr_0.8fr_1.1fr_1.2fr]">
        <div className="max-w-sm max-lg:col-span-2">
          <Logo />
          <p className="mt-7 font-display text-2xl leading-snug">{business.tagline}</p>
          <p className="mt-4 text-[0.9375rem] text-cream/75">
            An established carpentry and furniture business with more than 15 years of experience in residential and commercial woodwork.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-3 label text-gold">Explore</h2>
          <ul className="text-[0.9375rem]">
            {footerNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="mb-3 label text-gold">Services</h2>
          <ul className="text-[0.9375rem]">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services/${service.id}`} className={linkClass}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-lg:col-span-2">
          <h2 className="mb-3 label text-gold">Contact</h2>
          <ul className="text-[0.9375rem] text-cream/75 [&>li]:py-1.5">
            <li>{business.phone ? <a href={phoneUrl()} className="hover:text-cream">{business.phone}</a> : <Pending label="Phone number" />}</li>
            <li>
              {hasWhatsApp() ? (
                <a href={whatsAppUrl()} target="_blank" rel="noreferrer" className="hover:text-cream">Message on WhatsApp</a>
              ) : (
                <Pending label="WhatsApp number" />
              )}
            </li>
            <li>{business.email ? <a href={`mailto:${business.email}`} className="break-all hover:text-cream">{business.email}</a> : <Pending label="Email" />}</li>
            <li>{fullAddress() || <Pending label="Shop address" />}</li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-6 text-[0.9375rem] text-cream/75">
            {business.social.map((s) => (
              <li key={s.label} className="py-1.5">
                {s.url ? <a href={s.url} target="_blank" rel="noreferrer" className="hover:text-cream">{s.label}</a> : <Pending label={s.label} />}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className={cx('shell flex flex-col gap-3 pt-7 text-sm text-cream/70 lg:flex-row lg:justify-between lg:gap-10', hasWhatsApp() ? 'pb-24' : 'pb-7')}>
          <p>&copy; {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          {business.showPlaceholderNotices && (
            <p className="max-w-2xl">
              Preview version. Photography is illustrative, portfolio entries are demonstrations, and contact details and services are awaiting confirmation.
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
