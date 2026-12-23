import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { business } from '@/data/business'
import { cx } from '@/lib/cx'
import { hasWhatsApp, whatsAppUrl } from '@/lib/contact'
import { getMeta } from '@/lib/seo'

/**
 * Always within reach once a number is set in business.ts. The chat opens with the
 * page the visitor was on. It steps aside while an enquiry form is on screen, so it never covers a field.
 */
export function WhatsAppButton({ path }: { path: string }) {
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    setFormInView(false)
    const form = document.getElementById('enquiry')
    if (!form) return
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting))
    observer.observe(form)
    return () => observer.disconnect()
  }, [path])

  if (!hasWhatsApp()) return null
  const page = path === '/' ? '' : ` I was looking at "${getMeta(path).title.split(' | ')[0]}" on your website.`
  return (
    <a
      href={whatsAppUrl(`Hello ${business.name}, I would like to discuss a project.${page}`)}
      target="_blank"
      rel="noreferrer"
      className={cx(
        'fixed bottom-4 right-4 z-30 flex min-h-13 items-center gap-2.5 bg-gold px-5 font-semibold text-ink shadow-[0_6px_24px_rgb(23_21_19/0.35)] transition duration-300 hover:bg-walnut hover:text-cream sm:bottom-6 sm:right-6',
        formInView && 'invisible opacity-0',
      )}
    >
      <MessageCircle aria-hidden size={20} strokeWidth={1.75} /> WhatsApp us
    </a>
  )
}
