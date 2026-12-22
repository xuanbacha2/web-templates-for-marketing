import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Eyebrow } from './Eyebrow'

export function SectionHeading({ eyebrow, title, text, align = 'left', action, as: Tag = 'h2', className }: { eyebrow?: string; title: ReactNode; text?: ReactNode; align?: 'left' | 'center'; action?: ReactNode; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <div className={cx('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', align === 'center' && 'md:flex-col md:items-center text-center', className)}>
      <div className={cx('max-w-[640px]', align === 'center' && 'mx-auto flex flex-col items-center')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Tag className="mt-4 font-serif text-title font-normal tracking-[-0.01em] text-ink">{title}</Tag>
        {text && <p className="mt-4 text-[17px] leading-relaxed text-muted">{text}</p>}
      </div>
      {action}
    </div>
  )
}
