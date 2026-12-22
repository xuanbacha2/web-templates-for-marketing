import type { ReactNode } from 'react'

import { SITE } from '../content'
import { cx } from '../lib/cx'
import { Header } from './Header'
import { Container } from './Layout'

/** Khối trắng đầu tiên của mỗi trang: dải nhận diện Concept Demo + thanh điều hướng + nội dung mở đầu. */
export function TopSheet({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Container className="pt-3 sm:pt-6">
      <div className={cx('sheet p-3 sm:p-4', className)}>
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] bg-tint-2 px-3.5 py-1.5 text-[0.72rem] text-muted">
          <span className="inline-flex items-center gap-2 font-medium text-iris-ink">
            <span aria-hidden className="size-1.5 rounded-full bg-iris" />
            {SITE.demoBadge}
          </span>
          <span className="hidden sm:inline">{SITE.name} · {SITE.dateLabel}</span>
        </div>
        <Header />
        <div className="mt-3 sm:mt-4">{children}</div>
      </div>
    </Container>
  )
}

/** Khối trắng tiếp theo trên trang, giữ khoảng cách chuẩn phía trên. */
export function PageSheet({ children, className, id, labelledBy, tint }: { children: ReactNode; className?: string; id?: string; labelledBy?: string; tint?: boolean }) {
  return (
    <Container className="mt-4 sm:mt-6">
      <section id={id} aria-labelledby={labelledBy} className={cx('sheet p-3 sm:p-4', tint && 'bg-tint-2', className)}>
        {children}
      </section>
    </Container>
  )
}
