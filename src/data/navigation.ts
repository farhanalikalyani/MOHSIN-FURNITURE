export interface NavItem {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
]

export const footerNav: NavItem[] = [
  { label: 'About us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Commercial projects', to: '/commercial' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Our process', to: '/process' },
  { label: 'Contact us', to: '/contact' },
]
