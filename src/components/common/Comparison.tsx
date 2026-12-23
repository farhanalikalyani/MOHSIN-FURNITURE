import { useState, type CSSProperties } from 'react'
import { MoveHorizontal } from 'lucide-react'
import type { PhotoName } from '@/data/photos'
import { cx } from '@/lib/cx'
import { Photo } from './Photo'

export interface ComparisonData {
  before: PhotoName
  after: PhotoName
  beforeLabel: string
  afterLabel: string
  note?: string
}

/**
 * Two pictures of the same view with a draggable divider. A native range
 * input covers the frame, so mouse, touch, keyboard and screen readers all work.
 */
export function Comparison({ data, sizes, className }: { data: ComparisonData; sizes: string; className?: string }) {
  const [position, setPosition] = useState(50)
  const picture = 'absolute inset-0 h-full w-full'
  const tag = 'pointer-events-none absolute bottom-4 bg-ink/85 px-3 py-1.5 text-sm font-semibold text-cream transition-opacity duration-300'

  return (
    <figure>
      <div className={cx('relative select-none overflow-hidden', className)} style={{ '--at': `${position}%` } as CSSProperties}>
        <Photo name={data.after} sizes={sizes} className={picture} />
        <Photo name={data.before} sizes={sizes} className={cx(picture, '[clip-path:inset(0_calc(100%-var(--at))_0_0)]')} />
        <span className={cx(tag, 'left-4', position < 22 && 'opacity-0')}>{data.beforeLabel}</span>
        <span className={cx(tag, 'right-4', position > 78 && 'opacity-0')}>{data.afterLabel}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Compare ${data.beforeLabel.toLowerCase()} with ${data.afterLabel.toLowerCase()}`}
          aria-valuetext={`${position}% ${data.beforeLabel.toLowerCase()}`}
          className="peer absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-(--at) w-0.5 -translate-x-1/2 bg-gold" />
        <span
          aria-hidden
          className="pointer-events-none absolute left-(--at) top-1/2 grid size-13 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-walnut"
        >
          <MoveHorizontal size={22} strokeWidth={1.75} />
        </span>
      </div>
      {data.note && <figcaption className="mt-3 text-[0.8125rem] leading-snug text-muted-deep">{data.note}</figcaption>}
    </figure>
  )
}
