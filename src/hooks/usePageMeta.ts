import { useEffect } from 'react'
import { basePath } from '@/lib/asset'
import { getMeta, renderHead } from '@/lib/seo'
import { business } from '@/data/business'

const MANAGED = 'title, meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"]'

/** Keeps the document head in step with client-side navigation. */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    if (document.title === getMeta(pathname).title) return
    document.head.querySelectorAll(MANAGED).forEach((node) => node.remove())
    const template = document.createElement('template')
    template.innerHTML = renderHead(pathname, business.siteUrl || window.location.origin + basePath)
    document.head.append(template.content)
  }, [pathname])
}
