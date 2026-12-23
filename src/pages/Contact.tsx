import type { ReactNode } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import { TextLink } from '@/components/common/Button'
import { Pending } from '@/components/common/Notices'
import { ContactForm } from '@/components/forms/ContactForm'
import { PlainHero } from '@/components/sections/ImageHero'
import { business } from '@/data/business'
import { fullAddress, hasWhatsApp, phoneUrl, whatsAppUrl } from '@/lib/contact'

function Detail({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 border-b border-line py-4">
      <Icon aria-hidden size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-gold-deep" />
      <div className="min-w-0">
        <p className="text-sm text-muted-deep">{label}</p>
        <div className="font-semibold text-walnut">{children}</div>
      </div>
    </li>
  )
}

const link = 'underline decoration-line underline-offset-4 transition-colors hover:decoration-gold'

export default function Contact() {
  const address = fullAddress()
  return (
    <>
      <PlainHero
        title="Tell us what you have in mind"
        text="A few details are enough to start: what you need, roughly how big, and where it will go. We will come back with questions and next steps."
      />
      <div className="shell grid gap-x-16 gap-y-14 pb-[clamp(4.5rem,9vw,9rem)] lg:grid-cols-12">
        <section id="enquiry" aria-labelledby="enquiry-title" className="lg:col-span-7">
          <h2 id="enquiry-title" className="mb-7 border-t border-line pt-7 text-title text-walnut">Request a quote</h2>
          <ContactForm />
        </section>

        <section aria-labelledby="details-title" className="lg:col-span-5">
          <h2 id="details-title" className="border-t border-line pt-7 text-title text-walnut">Contact us</h2>
          <ul className="mt-3">
            <Detail icon={Phone} label="Phone">
              {business.phone ? <a href={phoneUrl()} className={link}>{business.phone}</a> : <Pending label="Phone number" />}
            </Detail>
            <Detail icon={MessageCircle} label="WhatsApp">
              {hasWhatsApp() ? <a href={whatsAppUrl()} target="_blank" rel="noreferrer" className={link}>Start a chat</a> : <Pending label="WhatsApp number" />}
            </Detail>
            <Detail icon={Mail} label="Email">
              {business.email ? <a href={`mailto:${business.email}`} className={`${link} break-all`}>{business.email}</a> : <Pending label="Email address" />}
            </Detail>
            <Detail icon={MapPin} label="Shop">
              {address ? (
                business.mapLink ? <a href={business.mapLink} target="_blank" rel="noreferrer" className={link}>{address}</a> : address
              ) : (
                <Pending label="Shop address" />
              )}
            </Detail>
            <Detail icon={Clock} label="Business hours">{business.workingHours || <Pending label="Opening hours" />}</Detail>
          </ul>

          <div className="mt-8 aspect-4/3 border border-line bg-white">
            {business.mapEmbedUrl ? (
              <iframe src={business.mapEmbedUrl} title={`Map showing ${business.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full" />
            ) : (
              <div className="grid h-full place-items-center p-6 text-center text-muted-deep">
                <div>
                  <MapPin aria-hidden size={28} strokeWidth={1.25} className="mx-auto mb-3 text-gold-deep" />
                  <Pending label="Google Map" />
                </div>
              </div>
            )}
          </div>
          <TextLink to="/commercial#enquiry" className="mt-6 text-walnut">Planning a commercial project? Use the detailed form</TextLink>
        </section>
      </div>
    </>
  )
}
