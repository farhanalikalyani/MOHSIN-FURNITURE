import type { ComponentProps, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { cx } from '@/lib/cx'

type Variant = 'gold' | 'dark' | 'outline' | 'outline-light'

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-cream',
  dark: 'bg-walnut text-cream hover:bg-gold hover:text-ink',
  outline: 'border border-walnut/40 text-walnut hover:border-walnut hover:bg-walnut hover:text-cream',
  'outline-light': 'border border-cream/45 text-cream hover:border-cream hover:bg-cream hover:text-ink',
}

const base =
  'group inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3.5 text-[0.9375rem] font-semibold leading-tight transition-colors duration-300 disabled:opacity-60'

interface Shared {
  variant?: Variant
  arrow?: boolean
  children: ReactNode
  className?: string
}

function Inner({ arrow, children }: Pick<Shared, 'arrow' | 'children'>) {
  return (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden size={18} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
}

export function ButtonLink({ variant = 'gold', arrow, children, className, ...props }: Shared & ComponentProps<typeof Link>) {
  return (
    <Link className={cx(base, variants[variant], className)} {...props}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  )
}

export function Button({ variant = 'gold', arrow, children, className, ...props }: Shared & ComponentProps<'button'>) {
  return (
    <button type="button" className={cx(base, variants[variant], className)} {...props}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}

export function ButtonAnchor({ variant = 'gold', arrow, children, className, ...props }: Shared & ComponentProps<'a'>) {
  return (
    <a className={cx(base, variants[variant], className)} {...props}>
      <Inner arrow={arrow}>{children}</Inner>
    </a>
  )
}

export function TextLink({ children, className, ...props }: { children: ReactNode } & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx('group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold', className)}
      {...props}
    >
      <span className="border-b border-current/35 pb-0.5 transition-colors duration-300 group-hover:border-current">{children}</span>
      <ArrowRight aria-hidden size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  )
}
