import { useEffect, useRef } from 'react'
import { AnimatePresence, m, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { asset } from '@/lib/asset'
import { photoManifest } from '@/data/photo-manifest'
import { photoAlt, type PhotoName } from '@/data/photos'
import { useScrollLock } from '@/hooks/useScrollLock'

interface LightboxProps {
  photos: PhotoName[]
  /** Open photo, or null when closed. */
  index: number | null
  onChange: (index: number | null) => void
}

const control = 'grid size-12 place-items-center bg-ink/70 text-cream transition-colors duration-200 hover:bg-gold hover:text-ink'

export function Lightbox({ photos, index, onChange }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = index !== null
  useScrollLock(open)

  useEffect(() => {
    const node = dialog.current
    if (open && !node?.open) node?.showModal()
    if (!open && node?.open) node.close()
  }, [open])

  const step = (by: number) => index !== null && onChange((index + by + photos.length) % photos.length)
  const many = photos.length > 1
  const name = open ? photos[index] : null

  return (
    <dialog
      ref={dialog}
      aria-label="Project photographs"
      onClose={() => onChange(null)}
      onKeyDown={(event) => {
        if (!many) return
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
      onClick={(event) => {
        if (!(event.target as Element).closest('button, img')) onChange(null)
      }}
      className="h-dvh w-full bg-ink text-cream backdrop:bg-transparent"
    >
      {name && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between py-3 pl-5 pr-3">
            <p className="text-sm" aria-live="polite">
              {many && `${index! + 1} of ${photos.length}`}
            </p>
            <button type="button" autoFocus aria-label="Close" className={control} onClick={() => onChange(null)}>
              <X aria-hidden size={24} strokeWidth={1.5} />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <m.img
                key={name}
                src={asset(`/images/${name}-${photoManifest[name].widths.at(-1)}.webp`)}
                alt={photoAlt[name]}
                draggable={false}
                className="absolute inset-0 m-auto max-h-full max-w-full touch-pan-y object-contain sm:px-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onPanEnd={(_event: PointerEvent, info: PanInfo) => {
                  if (many && Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) step(info.offset.x < 0 ? 1 : -1)
                }}
              />
            </AnimatePresence>
            {many && (
              <>
                <button type="button" aria-label="Previous photo" className={`${control} absolute left-3 top-1/2 -translate-y-1/2`} onClick={() => step(-1)}>
                  <ChevronLeft aria-hidden size={26} strokeWidth={1.5} />
                </button>
                <button type="button" aria-label="Next photo" className={`${control} absolute right-3 top-1/2 -translate-y-1/2`} onClick={() => step(1)}>
                  <ChevronRight aria-hidden size={26} strokeWidth={1.5} />
                </button>
              </>
            )}
          </div>
          <p className="px-5 py-5 text-center text-sm text-cream/85">{photoAlt[name]}</p>
        </div>
      )}
    </dialog>
  )
}
