import { Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

import { cx } from '../lib/cx'

/** Auto-advancing photo carousel with a pause control and dot pager. */
export function HeroCarousel({ slides, className, interval = 6000 }: { slides: { src: string; alt: string }[]; className?: string; interval?: number }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const playing = !paused && !reduce
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval)
    return () => window.clearTimeout(id)
  }, [playing, index, interval, slides.length])
  return (
    <div role="region" aria-roledescription="carousel" aria-label="Ảnh đường chạy" className={cx('relative isolate overflow-hidden rounded-[var(--radius-lg)] bg-tint', className)}>
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={slides[index].src}
          alt={slides[index].alt}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 size-full object-cover"
          aria-live={playing ? 'off' : 'polite'}
        />
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={!playing}
        className="absolute top-4 left-4 z-10 inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-tint/90 px-3 text-[0.78rem] font-medium text-iris-ink backdrop-blur transition-colors hover:bg-white"
      >
        {playing ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
        {playing ? 'Tạm dừng ảnh' : 'Chạy trình chiếu'}
      </button>
      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
        {slides.map((s, i) => (
          <button key={s.src} type="button" aria-label={`Xem ảnh ${i + 1} trên ${slides.length}`} aria-current={i === index || undefined} onClick={() => setIndex(i)} className="group grid h-10 min-w-10 place-items-center">
            <span className={cx('block h-2.5 rounded-full transition-[width,background-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]', i === index ? 'w-6 bg-iris' : 'w-2.5 bg-white group-hover:bg-tint')} />
          </button>
        ))}
      </div>
    </div>
  )
}
