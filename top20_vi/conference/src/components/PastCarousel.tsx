import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { HOME, PAST_EDITIONS, PHOTOS, SITE } from '../content'
import { IconButton } from './Button'
import { SectionTitle } from './PageHeader'

/** "Previously on" fan: the centre card in a pink frame, neighbours tilted behind. */
export function PastCarousel() {
  const n = PAST_EDITIONS.length
  const [active, setActive] = useState(n - 1)
  const go = (d: number) => setActive((a) => (a + d + n) % n)
  const current = PAST_EDITIONS[active]
  return (
    <section aria-label={HOME.previousTitle} className="overflow-hidden bg-paper py-16 sm:py-24">
      <SectionTitle className="text-center">{HOME.previousTitle}</SectionTitle>
      <div
        className="relative mx-auto mt-10 h-[420px] max-w-[760px] sm:h-[500px]"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1)
          if (e.key === 'ArrowRight') go(1)
        }}
      >
        {PAST_EDITIONS.map((ed, i) => {
          let off = i - active
          if (off > n / 2) off -= n
          if (off < -n / 2) off += n
          const center = off === 0
          return (
            <div key={ed.year} className="pointer-events-none absolute inset-x-0 top-0 flex justify-center" style={{ zIndex: center ? 3 : 1 }}>
              <motion.div
                aria-hidden={!center}
                initial={false}
                animate={{ x: `${off * 62}%`, rotate: off * 9, scale: center ? 1 : 0.84 }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                className={`pointer-events-auto w-[min(60vw,250px)] sm:w-[290px] ${center ? '' : 'cursor-pointer'}`}
                onClick={() => !center && setActive(i)}
              >
                <div className={center ? 'bg-pink p-2.5 pb-0 shadow-[var(--shadow-card)]' : 'bg-ink p-0 shadow-[var(--shadow-card)]'}>
                  <img
                    src={PHOTOS[ed.photo].src}
                    alt={center ? PHOTOS[ed.photo].alt : ''}
                    width={900}
                    height={1350}
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                  {center && (
                    <div className="py-4 text-center">
                      <p className="display text-[1.9rem] underline decoration-2 underline-offset-[6px]">
                        {SITE.name} {ed.year}
                      </p>
                      <p className="mt-1 font-mono text-xs text-ink/80">
                        {ed.city} · {ed.note}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )
        })}
        <div className="absolute inset-x-0 top-[42%] z-10 flex justify-between px-1 sm:px-6">
          <IconButton tone="pink" aria-label="Previous edition" onClick={() => go(-1)} className="shadow-[var(--shadow-pop-sm)] ring-2 ring-ink">
            <ArrowLeft className="size-5" />
          </IconButton>
          <IconButton tone="pink" aria-label="Next edition" onClick={() => go(1)} className="shadow-[var(--shadow-pop-sm)] ring-2 ring-ink">
            <ArrowRight className="size-5" />
          </IconButton>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {SITE.name} {current.year}, {current.city}
        </p>
      </div>
    </section>
  )
}
