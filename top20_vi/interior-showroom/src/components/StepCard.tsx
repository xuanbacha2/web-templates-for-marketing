import type { Step } from '../content'
import { cx } from '../lib/cx'
import { pad2 } from '../lib/format'
import { Photo } from './Photo'

/** The white process card: 01/04, photo, title, body. */
export function StepCard({ step, total, className }: { step: Step; total: number; className?: string }) {
  return (
    <article className={cx('bg-paper p-5 text-center text-ink shadow-[var(--shadow-float)] sm:p-6', className)}>
      <p className="text-[12px] text-muted tabular-nums">
        {pad2(step.n)}/{pad2(total)}
      </p>
      <Photo src={step.image} alt="" ratio="1.42 / 1" className="mt-6" />
      <h3 className="mt-7 font-serif text-[clamp(1.25rem,1.05rem+0.6vw,1.5rem)] tracking-[0.01em] uppercase">{step.title}</h3>
      <p className="mx-auto mt-4 max-w-[30ch] text-[14.5px] leading-relaxed text-ink-2">{step.body}</p>
    </article>
  )
}
