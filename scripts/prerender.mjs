/**
 * Runs after the Vite builds. Writes one complete HTML file per route, so
 * search engines and social previews get real titles, metadata and content,
 * then writes robots.txt and (once the domain is known) sitemap.xml.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, renderHead, prerenderPaths, indexablePaths, business, basePath } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const siteUrl = (process.env.SITE_URL || business.siteUrl).replace(/\/+$/, '')
const template = await readFile('dist/index.html', 'utf8')

// Preload the fonts used above the fold
const assets = await readdir('dist/assets')
const preloads = assets
  .filter((f) => /^(manrope-latin-wght|cormorant-garamond-latin-500).*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="${basePath}/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ')

async function writePage(route, file) {
  const html = template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => `${renderHead(route, siteUrl)}\n    ${preloads}`)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-route="${route}">${render(route)}</div>`)
  if (!html.includes('data-route=')) throw new Error('index.html no longer contains the #root placeholder')
  const target = path.join('dist', file)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, html)
}

for (const route of prerenderPaths) await writePage(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
await writePage('/404', '404.html')

await writeFile('dist/robots.txt', ['User-agent: *', 'Allow: /', ...(siteUrl ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : []), ''].join('\n'))
if (siteUrl) {
  const urls = indexablePaths.map((p) => `  <url><loc>${siteUrl}${p === '/' ? '/' : p}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
await rm('dist-ssr', { recursive: true, force: true })

console.log(`Prerendered ${prerenderPaths.length + 1} pages`)
if (!siteUrl) console.warn('No siteUrl set in src/data/business.ts: canonical links and sitemap.xml were skipped.')
