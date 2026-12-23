/** Folder the site is served from: '' at a domain root, '/repo-name' on GitHub Pages. */
export const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '')

/** Address of a file in public/. */
export const asset = (path: string) => `${basePath}${path}`

/** Browser path without the folder the site is served from. */
export const stripBase = (pathname: string) =>
  pathname.toLowerCase().startsWith(basePath.toLowerCase()) ? pathname.slice(basePath.length) || '/' : pathname
