import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { basePath } from './lib/asset'

export { basePath } from './lib/asset'
export { business } from './data/business'
export { indexablePaths, prerenderPaths, renderHead } from './lib/seo'

export const render = (path: string) =>
  renderToString(
    <StaticRouter basename={basePath || '/'} location={basePath + path}>
      <App />
    </StaticRouter>,
  )
