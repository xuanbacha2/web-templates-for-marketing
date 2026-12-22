import { useLayoutEffect, useRef, type ReactNode } from 'react'

import { cx } from '../lib/cx'

/**
 * Scales one line of display type so it exactly fills its container's width,
 * re-measuring on resize and once web fonts have loaded.
 */
export function FitText({
  children,
  className,
  as: As = 'span',
  max = 520,
}: {
  children: ReactNode
  className?: string
  as?: 'span' | 'h1' | 'p'
  max?: number
}) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const fit = () => {
      i.style.fontSize = '100px'
      const w = i.scrollWidth
      if (!w) return
      i.style.fontSize = Math.min(max, (o.clientWidth / w) * 100 * 0.995) + 'px'
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(o)
    document.fonts?.ready.then(fit).catch(() => {})
    return () => ro.disconnect()
  }, [max])
  return (
    <div ref={outer} className="w-full">
      <As ref={inner as never} className={cx('block w-max whitespace-nowrap', className)}>
        {children}
      </As>
    </div>
  )
}
