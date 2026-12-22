import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type AlertTone = 'info' | 'success' | 'error'

const tones: Record<AlertTone, { cls: string; Icon: typeof Info }> = {
  info: { cls: 'border-line bg-shell text-ink-2', Icon: Info },
  success: { cls: 'border-success/30 bg-success-soft text-success', Icon: CircleCheck },
  error: { cls: 'border-danger/30 bg-danger-soft text-danger', Icon: CircleAlert },
}

export function Alert({ tone = 'info', title, children, className }: { tone?: AlertTone; title?: string; children?: ReactNode; className?: string }) {
  const { cls, Icon } = tones[tone]
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cx('flex gap-3 border px-4 py-3.5 text-[15px] leading-snug', cls, className)}>
      <Icon aria-hidden strokeWidth={1.8} className="mt-px size-5 shrink-0" />
      <div>
        {title && <p className="font-medium">{title}</p>}
        {children && <div className={cx(title && 'mt-0.5', 'opacity-95')}>{children}</div>}
      </div>
    </div>
  )
}
