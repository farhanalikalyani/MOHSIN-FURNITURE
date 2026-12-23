import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { ButtonLink } from '@/components/common/Button'
import { Logo } from '@/components/common/Logo'
import { business } from '@/data/business'
import { mainNav } from '@/data/navigation'
import { hasWhatsApp, phoneUrl, whatsAppUrl } from '@/lib/contact'
import { useScrollLock } from '@/hooks/useScrollLock'
import { cx } from '@/lib/cx'

export function Header({ overlay }: { overlay: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const clear = overlay && !scrolled

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,color,border-color] duration-500',
        clear ? 'border-cream/20 text-cream' : 'border-line bg-cream text-walnut',
      )}
    >
      <div className={cx('shell flex items-center justify-between gap-6 transition-[height] duration-500', scrolled ? 'h-[4.5rem]' : 'h-[4.5rem] lg:h-24')}>
        <Link to="/" className="py-1.5">
          <Logo />
          <span className="sr-only"> home page</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-8">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="group relative block py-3 text-[0.9375rem] font-medium">
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden
                        className={cx(
                          'absolute inset-x-0 bottom-2 h-px origin-left bg-gold transition-transform duration-400 group-hover:scale-x-100',
                          isActive ? 'scale-x-100' : 'scale-x-0',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink to="/contact#enquiry" variant={clear ? 'outline-light' : 'dark'} className="!min-h-11 whitespace-nowrap !px-3.5 !py-2.5 max-[21.5rem]:!hidden sm:!px-5">
            <span className="sm:hidden">Get a Quote</span>
            <span className="max-sm:hidden">Request a Quote</span>
          </ButtonLink>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="-mr-3 grid size-12 place-items-center lg:hidden"
          >
            <Menu aria-hidden size={26} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useScrollLock(open)

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
  }, [open])

  // The menu has no purpose once the full navigation is visible
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => desktop.matches && onClose()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [onClose])

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="h-dvh w-full bg-transparent backdrop:bg-transparent"
    >
      <AnimatePresence onExitComplete={() => dialog.current?.close()}>
        {open && (
          <m.div
            className="flex h-full flex-col overflow-y-auto bg-ink text-cream"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 0.7, 0.2, 1] }}
          >
            <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line-dark">
              <Logo />
              <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-3 grid size-12 place-items-center">
                <X aria-hidden size={26} strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label="Mobile" className="shell flex-1 py-4">
              <ul>
                {mainNav.map((item, i) => (
                  <m.li
                    key={item.to}
                    className="border-b border-line-dark"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.045, duration: 0.45 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) => cx('flex min-h-14 items-center py-2.5 font-display text-[1.875rem] leading-tight', isActive && 'text-gold')}
                    >
                      {item.label}
                    </NavLink>
                  </m.li>
                ))}
              </ul>
            </nav>
            <div className="shell pb-8">
              <ButtonLink to="/contact#enquiry" onClick={onClose} arrow className="w-full">
                Request a Quote
              </ButtonLink>
              <ButtonLink to="/commercial#enquiry" onClick={onClose} variant="outline-light" className="mt-3 w-full">
                Commercial enquiry
              </ButtonLink>
              {(business.phone || hasWhatsApp()) && (
                <div className="mt-3 flex justify-center gap-8 font-semibold">
                  {business.phone && <a href={phoneUrl()} className="py-3">Call us</a>}
                  {hasWhatsApp() && <a href={whatsAppUrl()} target="_blank" rel="noreferrer" className="py-3">WhatsApp</a>}
                </div>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </dialog>
  )
}
