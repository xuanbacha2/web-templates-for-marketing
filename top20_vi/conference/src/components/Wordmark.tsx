import { cx } from '../lib/cx'

/** The ASSEMBLY wordmark, set in Archivo Expanded Black. */
export function Wordmark({ className, tone = 'cobalt' }: { className?: string; tone?: 'cobalt' | 'pink' | 'paper' | 'ink' }) {
  const tones = { cobalt: 'text-cobalt', pink: 'text-pink', paper: 'text-paper', ink: 'text-ink' }
  return (
    <span className={cx('font-logo leading-none font-black tracking-[-0.02em] uppercase', tones[tone], className)} style={{ fontStretch: '125%' }}>
      Assembly
    </span>
  )
}
