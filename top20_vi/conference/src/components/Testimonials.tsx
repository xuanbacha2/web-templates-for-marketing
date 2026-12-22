import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { HOME, PHOTOS } from '../content'
import { speakerBySlug } from '../lib/format'
import { IconButton } from './Button'

/** Framed portrait + white quote card, stepped with the round arrows. */
export function Testimonials() {
  const items = HOME.testimonials
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (d: number) => {
    setDir(d)
    setI((n) => (n + d + items.length) % items.length)
  }
  const t = items[i]
  const photo = 'photo' in t && t.photo ? PHOTOS[t.photo].src : speakerBySlug(t.speaker!)?.photo
  return (
    <section aria-roledescription="carousel" aria-label="What people say" className="on-dark grid-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="relative min-h-[340px] sm:min-h-[260px]">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.figure
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-4 sm:grid-cols-[minmax(0,15rem)_1fr]"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
            >
              <div className="w-40 bg-paper p-2 sm:w-auto">
                <img src={photo} alt="" width={480} height={480} className="aspect-square w-full object-cover" />
              </div>
              <div className="flex flex-col bg-paper p-6 text-ink sm:p-8">
                <Quote aria-hidden className="size-9 fill-ink" strokeWidth={0} />
                <blockquote className="mt-3 text-lg leading-relaxed font-medium sm:text-[1.35rem]">{t.quote}</blockquote>
                <figcaption className="mt-auto pt-6 text-sm text-muted">
                  <span className="font-semibold text-ink">{t.name}</span>, {t.role}
                </figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex gap-2" aria-hidden>
            {items.map((_, n) => (
              <span key={n} className={`h-1.5 rounded-full transition-all duration-[var(--duration-base)] ${n === i ? 'w-8 bg-lime' : 'w-3 bg-paper/40'}`} />
            ))}
          </div>
          <div className="flex gap-2">
            <IconButton aria-label="Previous testimonial" onClick={() => go(-1)}>
              <ArrowLeft className="size-5" />
            </IconButton>
            <IconButton aria-label="Next testimonial" onClick={() => go(1)}>
              <ArrowRight className="size-5" />
            </IconButton>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Testimonial {i + 1} of {items.length}: {t.name}
        </p>
      </div>
    </section>
  )
}
