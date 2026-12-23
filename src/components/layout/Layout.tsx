import { useEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { Outlet, useLocation } from 'react-router'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getMeta, normalisePath } from '@/lib/seo'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, hash } = useLocation()
  const path = normalisePath(pathname)
  const main = useRef<HTMLElement>(null)
  const firstPath = useRef<string | null>(path)
  usePageMeta(path)

  useEffect(() => {
    const isFirst = firstPath.current === path
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        const smooth = isFirst && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
      }
    } else if (!isFirst) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    if (!isFirst) {
      // Move keyboard and screen reader users to the new page
      main.current?.focus({ preventScroll: true })
      firstPath.current = path
    }
  }, [path, hash])

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-50 -translate-y-24 bg-gold px-5 py-3 font-semibold text-ink focus:translate-y-0">
        Skip to content
      </a>
      <Header overlay={Boolean(getMeta(path).overlayHeader)} />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <PageFade key={path}>
          <Outlet />
        </PageFade>
      </main>
      <Footer />
      <WhatsAppButton path={path} />
    </>
  )
}

let firstRender = true

/** Fades between pages. The first page is shown at once so nothing delays the opening image. */
function PageFade({ children }: { children: React.ReactNode }) {
  const skip = useRef(firstRender)
  useEffect(() => {
    firstRender = false
  }, [])
  return (
    <m.div initial={skip.current ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      {children}
    </m.div>
  )
}
