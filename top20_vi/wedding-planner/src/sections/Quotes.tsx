import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { IconButton } from '../components/Button'
import { TESTIMONIALS } from '../data'

/** Hiển thị từng lời nhận xét với mũi tên chuyển qua lại. */
export function Quotes() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((i + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <section aria-labelledby="quotes-title" className="border-t border-line bg-paper">
      <div className="frame flex flex-col items-center gap-8 px-5 py-20 text-center sm:px-10 lg:py-28">
        <h2 id="quotes-title" className="eyebrow">
          Cặp đôi nói về Mùa Yêu
        </h2>
        <div className="relative min-h-[220px] w-full max-w-4xl sm:min-h-[180px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col items-center gap-6">
              <blockquote className="display text-[clamp(30px,3.4vw,48px)] leading-[1.16] text-ink">“{t.quote}”</blockquote>
              <figcaption className="text-[14px] text-muted">
                <span className="font-medium text-ink">{t.name}</span> · {t.detail}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-4">
          <IconButton aria-label="Nhận xét trước" size="sm" onClick={() => go(-1)}>
            <ArrowLeft className="size-4" aria-hidden />
          </IconButton>
          <span className="min-w-14 text-[13px] text-muted tabular-nums">
            {i + 1} / {TESTIMONIALS.length}
          </span>
          <IconButton aria-label="Nhận xét kế tiếp" size="sm" onClick={() => go(1)}>
            <ArrowRight className="size-4" aria-hidden />
          </IconButton>
        </div>
      </div>
    </section>
  )
}
