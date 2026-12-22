import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import { IconButton } from './Button'

/** One large photograph at a time with round previous and next buttons. */
export function Carousel({ slides, label, className }: { slides: { src: string; alt: string }[]; label: string; className?: string }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const go = (d: number) => setState(([i]) => [(i + d + slides.length) % slides.length, d])
  const slide = slides[index]
  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cx('relative overflow-hidden bg-sand', className)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
    >
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          custom={dir}
          initial={{ opacity: 0, x: dir * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -60 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
          aria-roledescription="slide"
          aria-label={`Ảnh ${index + 1} trên ${slides.length}`}
        />
      </AnimatePresence>
      <div className="absolute inset-y-0 left-3 flex items-center md:left-5">
        <IconButton variant="light" size="sm" aria-label="Ảnh trước" onClick={() => go(-1)}>
          <ArrowLeft className="size-4" />
        </IconButton>
      </div>
      <div className="absolute inset-y-0 right-3 flex items-center md:right-5">
        <IconButton variant="light" size="sm" aria-label="Ảnh tiếp theo" onClick={() => go(1)}>
          <ArrowRight className="size-4" />
        </IconButton>
      </div>
      <p aria-live="polite" className="round absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-cream tabular-nums">
        {index + 1} / {slides.length}
      </p>
    </section>
  )
}

/**
 * A horizontal rail you can drag with a mouse, swipe on touch, or scroll with
 * the keyboard. A rust "Drag" disc follows the pointer while it is over the rail.
 */
export function DragRail({ children, label, dragLabel = 'Kéo xem', className }: { children: ReactNode; label: string; dragLabel?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null)
  const [grabbing, setGrabbing] = useState(false)
  return (
    <div className={cx('relative', className)}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cx('scrollbar-none flex gap-4 overflow-x-auto overscroll-x-contain focus-visible:outline-offset-4 md:gap-5 md:cursor-none', grabbing && 'select-none')}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !ref.current) return
          drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false }
          setGrabbing(true)
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') {
            const r = ref.current!.getBoundingClientRect()
            setCursor({ x: e.clientX - r.left, y: e.clientY - r.top })
          }
          const d = drag.current
          if (!d || !ref.current) return
          const dx = e.clientX - d.x
          if (Math.abs(dx) > 4) d.moved = true
          ref.current.scrollLeft = d.left - dx
        }}
        onPointerUp={() => {
          setGrabbing(false)
          window.setTimeout(() => (drag.current = null))
        }}
        onPointerLeave={() => {
          setCursor(null)
          setGrabbing(false)
          drag.current = null
        }}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
      >
        {children}
      </div>
      {cursor && (
        <span
          aria-hidden
          className={cx(
            'round pointer-events-none absolute z-10 hidden size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rust text-xs font-semibold text-cream transition-[scale] duration-[var(--duration-fast)] md:flex',
            grabbing && 'scale-90',
          )}
          style={{ left: cursor.x, top: cursor.y }}
        >
          {dragLabel}
        </span>
      )}
    </div>
  )
}
