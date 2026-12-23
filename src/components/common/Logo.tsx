import { cx } from '@/lib/cx'

/** Temporary wordmark: an M drawn as two posts and a dovetail key. Replace when the real logo is supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-3', className)}>
      <svg viewBox="0 0 34 30" aria-hidden className="h-7 w-auto shrink-0 fill-gold sm:h-8">
        <path d="M0 0h8v30H0zM26 0h8v30h-8zM9.5 0h15L20 17h-6z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.5rem] font-medium leading-[0.85] tracking-[0.06em] sm:text-[1.625rem]">MOHSIN</span>{' '}
        <span className="mt-1.5 text-[0.625rem] font-semibold leading-none tracking-[0.335em]">FURNITURE</span>
      </span>
    </span>
  )
}
