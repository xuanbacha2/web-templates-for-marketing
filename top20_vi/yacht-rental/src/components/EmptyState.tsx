import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ icon, title, text, action, className }: { icon: ReactNode; title: string; text: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center border border-dashed border-line-strong/60 bg-shell/60 px-6 py-14 text-center', className)}>
      <span aria-hidden className="grid size-14 place-items-center border border-line bg-paper text-ink-2 [&_svg]:size-6">
        {icon}
      </span>
      <h3 className="mt-5 font-serif text-[28px] leading-tight text-ink">{title}</h3>
      <p className="mt-2 max-w-[420px] text-[15px] leading-relaxed text-muted">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
