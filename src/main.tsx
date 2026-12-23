import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { basePath, stripBase } from './lib/asset'
import { normalisePath } from './lib/seo'
import './styles/index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={basePath || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages record which route they hold. Anything else
// (development, unknown URLs) is rendered from scratch.
if (root.dataset.route === normalisePath(stripBase(window.location.pathname))) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
