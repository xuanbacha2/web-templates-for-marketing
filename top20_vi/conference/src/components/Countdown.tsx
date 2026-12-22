import { useEffect, useState } from 'react'

import { cx } from '../lib/cx'

function parts(target: number, now: number) {
  const ms = Math.max(0, target - now)
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    mins: Math.floor(ms / 60_000) % 60,
    secs: Math.floor(ms / 1000) % 60,
  }
}

/** Ticking countdown to an ISO date. Announces nothing every second. */
export function Countdown({ to, tone = 'light', className }: { to: string; tone?: 'light' | 'dark'; className?: string }) {
  const target = new Date(to).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])
  const p = parts(target, now)
  const cells = [
    { v: p.days, l: 'days' },
    { v: p.hours, l: 'hours' },
    { v: p.mins, l: 'mins' },
    { v: p.secs, l: 'secs' },
  ]
  return (
    <div
      className={cx('flex gap-2 sm:gap-3', className)}
      role="timer"
      aria-live="off"
      aria-label={`${p.days} days, ${p.hours} hours and ${p.mins} minutes left`}
    >
      {cells.map((c) => (
        <div
          key={c.l}
          className={cx(
            'grid min-w-[4.2rem] justify-items-center rounded-[var(--radius-sm)] px-2 py-2.5',
            tone === 'dark' ? 'bg-midnight text-paper' : 'bg-paper text-ink ring-2 ring-ink',
          )}
        >
          <span className="display text-[2rem] tabular-nums sm:text-[2.4rem]">{String(c.v).padStart(2, '0')}</span>
          <span className="font-mono text-[0.6875rem] uppercase opacity-80">{c.l}</span>
        </div>
      ))}
    </div>
  )
}
