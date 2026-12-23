import { photoManifest } from '@/data/photo-manifest'
import { photoAlt, type PhotoName } from '@/data/photos'
import { asset } from '@/lib/asset'
import { cx } from '@/lib/cx'

interface PhotoProps {
  name: PhotoName
  /** How wide the image is displayed, so the browser picks the right file. */
  sizes: string
  className?: string
  priority?: boolean
  /** Use when nearby text already describes the image. */
  decorative?: boolean
}

export function Photo({ name, sizes, className, priority, decorative }: PhotoProps) {
  const { width, height, widths, color } = photoManifest[name]
  const src = (w: number) => asset(`/images/${name}-${w}.webp`)
  return (
    <img
      src={src(widths[Math.min(1, widths.length - 1)])}
      srcSet={widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={decorative ? '' : photoAlt[name]}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
      style={{ backgroundColor: color }}
      className={cx('object-cover', className)}
    />
  )
}
