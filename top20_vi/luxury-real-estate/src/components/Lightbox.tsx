import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import { IMAGES, type ImageKey } from '../content'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'

export function Lightbox({ images, index, onClose, onIndex }: { images: ImageKey[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  return createPortal(
    <AnimatePresence>{index !== null && <Panel images={images} index={index} onClose={onClose} onIndex={onIndex} />}</AnimatePresence>,
    document.body,
  )
}

function Panel({ images, index, onClose, onIndex }: { images: ImageKey[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  const go = (d: number) => onIndex((index + d + images.length) % images.length)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images.length, onIndex])
  const img = IMAGES[images[index]]
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${images.length}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="on-dark fixed inset-0 z-[85] flex flex-col bg-scrim/95 text-white"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm text-night-muted tabular">
          {index + 1} / {images.length}
        </p>
        <IconButton aria-label="Close photos" tone="light" onClick={onClose} data-autofocus>
          <X className="size-5" />
        </IconButton>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20">
        <motion.img key={img.src} src={img.src} alt={img.alt} initial={{ opacity: 0.2 }} animate={{ opacity: 1 }} className="max-h-full max-w-full object-contain" />
        {images.length > 1 && (
          <>
            <IconButton aria-label="Previous photo" tone="light" onClick={() => go(-1)} className="absolute top-1/2 left-2 -translate-y-1/2 bg-night/70 sm:left-6">
              <ChevronLeft className="size-6" />
            </IconButton>
            <IconButton aria-label="Next photo" tone="light" onClick={() => go(1)} className="absolute top-1/2 right-2 -translate-y-1/2 bg-night/70 sm:right-6">
              <ChevronRight className="size-6" />
            </IconButton>
          </>
        )}
      </div>
      <p className="px-4 pb-5 text-center text-sm text-night-muted">{img.alt}</p>
    </motion.div>
  )
}
