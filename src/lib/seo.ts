import { business } from '@/data/business'
import { findProject, projects } from '@/data/projects'
import { findService, services } from '@/data/services'

export interface PageMeta {
  title: string
  description: string
  /** Header sits transparently over a dark opening image. */
  overlayHeader?: boolean
  noindex?: boolean
}

const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Mohsin Furniture | Custom Furniture and Architectural Woodwork',
    description:
      'Bespoke furniture, kitchens, wardrobes, doors and architectural woodwork for homes and commercial spaces. More than 15 years of carpentry experience.',
    overlayHeader: true,
  },
  '/about': {
    title: 'About Us | Mohsin Furniture',
    description:
      'Mohsin Furniture is an established carpentry and furniture business with more than 15 years of experience in residential and commercial woodwork.',
  },
  '/services': {
    title: 'Furniture and Carpentry Services | Mohsin Furniture',
    description:
      'Custom furniture, kitchen cabinets, wardrobes, wooden doors, TV units, wall panels, interior and commercial woodwork, and furniture repair.',
  },
  '/commercial': {
    title: 'Commercial Woodwork and Fit-Out Joinery | Mohsin Furniture',
    description:
      'Woodwork for plazas, offices, retail and corporate interiors. Send drawings or a brief to discuss a commercial project with Mohsin Furniture.',
  },
  '/portfolio': {
    title: 'Portfolio | Mohsin Furniture',
    description: 'Browse residential, commercial, kitchen, furniture and interior woodwork by category.',
  },
  '/process': {
    title: 'Our Process | Mohsin Furniture',
    description:
      'How a project runs, from consultation and design through production to delivery and installation, and what we need from you at each stage.',
  },
  '/contact': {
    title: 'Contact and Quotation Requests | Mohsin Furniture',
    description: 'Request a quotation or ask a question about custom furniture, fitted joinery or a commercial woodworking project.',
  },
}

const notFound: PageMeta = {
  title: 'Page not found | Mohsin Furniture',
  description: 'The page you were looking for could not be found.',
  noindex: true,
}

export const normalisePath = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path) || '/'

export function getMeta(rawPath: string): PageMeta {
  const path = normalisePath(rawPath)
  if (Object.hasOwn(pages, path)) return pages[path]
  const service = path.startsWith('/services/') ? findService(path.slice('/services/'.length)) : undefined
  if (service) return service.meta
  const project = path.startsWith('/portfolio/') ? findProject(path.slice('/portfolio/'.length)) : undefined
  if (project) return { title: `${project.name} | Mohsin Furniture`, description: project.summary, noindex: project.sample }
  return notFound
}

export const prerenderPaths = [...Object.keys(pages), ...services.map((s) => `/services/${s.id}`), ...projects.map((p) => `/portfolio/${p.slug}`)]
export const indexablePaths = prerenderPaths.filter((path) => !getMeta(path).noindex)

/** Only confirmed facts go in: empty business fields are left out entirely. */
function structuredData(path: string, siteUrl: string) {
  const address = business.address && {
    '@type': 'PostalAddress',
    streetAddress: business.address,
    ...(business.city && { addressLocality: business.city }),
    ...(business.country && { addressCountry: business.country }),
  }
  const social = business.social.map((s) => s.url).filter(Boolean)
  const organisation = {
    '@type': address ? 'HomeAndConstructionBusiness' : 'Organization',
    ...(siteUrl && { '@id': `${siteUrl}/#business`, url: siteUrl, image: `${siteUrl}/images/og.jpg` }),
    name: business.name,
    slogan: business.tagline,
    description: 'Furniture manufacturing, carpentry and architectural woodwork for residential and commercial spaces.',
    ...(business.phone && { telephone: business.phone }),
    ...(business.email && { email: business.email }),
    ...(address && { address }),
    ...(social.length && { sameAs: social }),
    knowsAbout: services.map((s) => s.title),
  }
  const graph: object[] = [organisation]
  if (path === '/services') {
    graph.push({
      '@type': 'ItemList',
      name: 'Services',
      itemListElement: services.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.title,
        ...(siteUrl && { url: `${siteUrl}/services/${s.id}` }),
      })),
    })
  }
  const service = path.startsWith('/services/') && findService(path.slice('/services/'.length))
  if (service) {
    graph.push({
      '@type': 'Service',
      name: service.title,
      description: service.description,
      provider: siteUrl ? { '@id': `${siteUrl}/#business` } : { '@type': 'Organization', name: business.name },
    })
  }
  if (siteUrl && path !== '/') {
    const parts = path.split('/').filter(Boolean)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        ...parts.map((_, i) => {
          const url = `/${parts.slice(0, i + 1).join('/')}`
          return { '@type': 'ListItem', position: i + 2, name: getMeta(url).title.split(' | ')[0], item: siteUrl + url }
        }),
      ],
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Head tags for the prerendered HTML files. */
export function renderHead(rawPath: string, siteUrl: string) {
  const path = normalisePath(rawPath)
  const meta = getMeta(path)
  const url = siteUrl && `${siteUrl}${path === '/' ? '/' : path}`
  return [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}">`,
    meta.noindex && '<meta name="robots" content="noindex">',
    url && !meta.noindex && `<link rel="canonical" href="${escape(url)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${escape(business.name)}">`,
    `<meta property="og:title" content="${escape(meta.title)}">`,
    `<meta property="og:description" content="${escape(meta.description)}">`,
    url && `<meta property="og:url" content="${escape(url)}">`,
    `<meta property="og:image" content="${escape(siteUrl)}/images/og.jpg">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    !meta.noindex &&
      `<script type="application/ld+json">${JSON.stringify(structuredData(path, siteUrl)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}
