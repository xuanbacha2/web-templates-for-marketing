import { ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type KeyboardEvent } from 'react'

import { HOME, IMG, STEPS } from '../content'
import { cx } from '../lib/cx'
import { pad2 } from '../lib/format'
import { Display, Eyebrow } from './Display'
import { IconButton } from './Button'
import { StepCard } from './StepCard'

/** Dark process section with the step card carousel. */
export function Approach({ showScrollHint = true }: { showScrollHint?: boolean }) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (n: number) => {
    const next = (n + STEPS.length) % STEPS.length
    setDir(next > i ? 1 : -1)
    setI(next)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(i + 1)
    if (e.key === 'ArrowLeft') go(i - 1)
  }
  const step = STEPS[i]
  return (
    <section aria-labelledby="approach-title" className="on-dark grain relative isolate overflow-hidden bg-espresso text-cream">
      <img src={IMG.hero} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso/40 via-espresso/30 to-espresso/80" />
      <div className="container-page relative z-10 py-24 lg:py-32">
        <div className="text-center">
          <Eyebrow tone="light">{HOME.approach.eyebrow}</Eyebrow>
          <Display id="approach-title" lines={[HOME.approach.title]} size="lg" className="mt-4" />
          <p className="mt-5 text-[13px] text-cream-muted">{HOME.approach.sub}</p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,27rem)_1fr]">
          <ol className="hidden flex-col gap-1 lg:flex" aria-label="Steps">
            {STEPS.map((s, n) => (
              <li key={s.n}>
                <button
                  type="button"
                  onClick={() => go(n)}
                  aria-current={n === i ? 'step' : undefined}
                  className={cx(
                    'flex min-h-12 w-full items-baseline gap-4 border-b border-night-line py-3 text-left transition-colors',
                    n === i ? 'text-cream' : 'text-cream-muted hover:text-cream',
                  )}
                >
                  <span className="text-[12px] tabular-nums">{pad2(s.n)}</span>
                  <span className="label-track">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>

          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Our approach, step by step"
            tabIndex={0}
            onKeyDown={onKey}
            className="relative mx-auto w-full max-w-[27rem] focus-visible:outline-offset-8"
          >
            <div aria-live="polite" className="grid">
              <AnimatePresence initial={false} mode="popLayout" custom={dir}>
                <motion.div
                  key={step.n}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="[grid-area:1/1]"
                >
                  <StepCard step={step} total={STEPS.length} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <IconButton tone="light" aria-label="Previous step" onClick={() => go(i - 1)}>
                <ArrowLeft className="size-4" strokeWidth={1.5} />
              </IconButton>
              <div className="flex gap-1">
                {STEPS.map((s, n) => (
                  <button key={s.n} type="button" onClick={() => go(n)} aria-label={`Step ${n + 1}: ${s.title}`} aria-current={n === i ? 'step' : undefined} className="grid size-10 place-items-center">
                    <span className={cx('block h-px transition-all duration-[var(--duration-base)]', n === i ? 'w-7 bg-cream' : 'w-3.5 bg-cream/40')} />
                  </button>
                ))}
              </div>
              <IconButton tone="light" aria-label="Next step" onClick={() => go(i + 1)}>
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </IconButton>
            </div>
          </div>

          <div className="hidden lg:block">
            <p className="label-track text-cream-muted">Typical duration</p>
            <p className="mt-2 font-serif text-[1.75rem]">{step.duration}</p>
            <p className="mt-8 label-track text-cream-muted">You receive</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {step.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-oak" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {showScrollHint && (
          <p className="mt-16 flex items-center justify-center gap-1.5 text-[12px] text-cream-muted">
            Scroll to explore <ArrowDown className="size-3 animate-bob" strokeWidth={1.5} aria-hidden />
          </p>
        )}
      </div>
    </section>
  )
}
