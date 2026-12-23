import { business } from '@/data/business'
import { cx } from '@/lib/cx'

/** Caption for stock photography. Disappears when showPlaceholderNotices is false. */
export function StockNote({ className }: { className?: string }) {
  if (!business.showPlaceholderNotices) return null
  return <p className={cx('text-[0.8125rem] leading-snug', className)}>Illustrative photo, not our project</p>
}

export function SampleTag({ className }: { className?: string }) {
  return (
    <span className={cx('inline-block bg-cream px-3 py-1.5 text-[0.8125rem] font-semibold leading-tight text-walnut', className)}>
      Demonstration
    </span>
  )
}

/** Marks a business detail that is still unconfirmed. */
export function Pending({ label, className }: { label: string; className?: string }) {
  return <span className={cx('border-b border-dashed border-current/50 italic', className)}>{label} to be added</span>
}
