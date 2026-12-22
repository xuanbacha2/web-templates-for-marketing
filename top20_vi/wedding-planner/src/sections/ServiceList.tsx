import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Photo } from '../components/Photo'
import { SERVICES } from '../data'
import { IMAGES } from '../lib/images'
import { cx } from '../lib/cx'

/** Hover or focus a service to swap the tilted print beside the list. */
export function ServiceList() {
  const [active, setActive] = useState(0)
  const s = SERVICES[active]
  return (
    <section aria-labelledby="services-title" className="border-t border-line bg-paper">
      <div className="frame grid gap-12 px-5 py-16 sm:px-10 md:grid-cols-[1.1fr_1fr] md:items-center lg:px-20 lg:py-24">
        <div>
          <h2 id="services-title" className="sr-only">
            Các hạng mục dịch vụ
          </h2>
          <ul className="flex flex-col">
            {SERVICES.map((sv, i) => (
              <li key={sv.id} className="border-b border-line-soft first:border-t-0">
                <Link
                  to={`/services#${sv.id}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-describedby={i === active ? 'service-summary' : undefined}
                  className="group flex items-center gap-5 py-3.5 lg:py-4"
                >
                  <span className={cx('round inline-flex h-4 w-6 shrink-0 items-center justify-center rounded-full border text-[9px] tabular-nums transition-colors', i === active ? 'border-ink text-ink' : 'border-muted text-muted')} aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={cx('display text-[clamp(36px,4vw,58px)] transition-colors duration-[var(--duration-base)]', i === active ? 'text-ink' : 'text-faint group-hov:text-ink')}>{sv.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p id="service-summary" className="mt-6 max-w-md text-[15px] leading-relaxed text-body" aria-live="polite">
            {s.summary}
          </p>
        </div>
        <div className="relative mx-auto w-[min(78%,400px)] py-10">
          <div className="relative aspect-[4/5] w-full rotate-[8deg] rounded-[6px] bg-white shadow-photo">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={s.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <Photo name={s.image} alt={s.name} className="size-full rounded-[6px]" />
              </motion.div>
            </AnimatePresence>
          </div>
          <img src={IMAGES.butterfly} alt="" aria-hidden className="pointer-events-none absolute -top-[2%] -left-[10%] w-[34%] animate-float [--tilt:-22deg]" />
        </div>
      </div>
    </section>
  )
}
