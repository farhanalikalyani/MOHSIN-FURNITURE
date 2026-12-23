import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { business } from './data/business'
export { indexablePaths, prerenderPaths, renderHead } from './lib/seo'

export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
