import { cx } from '../lib/cx'

/** The tangerine rosette with a dashed inner ring that carries the dates. */
export function ScallopBadge({ big, small, className, spin = true }: { big: string; small: string; className?: string; spin?: boolean }) {
  const bumps = 14
  const r = 92
  const bump = 14
  let d = ''
  for (let i = 0; i < bumps; i++) {
    const a0 = (i / bumps) * Math.PI * 2
    const a1 = ((i + 1) / bumps) * Math.PI * 2
    const am = (a0 + a1) / 2
    const p0 = [100 + r * Math.cos(a0), 100 + r * Math.sin(a0)]
    const p1 = [100 + r * Math.cos(a1), 100 + r * Math.sin(a1)]
    const c = [100 + (r + bump * 1.9) * Math.cos(am), 100 + (r + bump * 1.9) * Math.sin(am)]
    d += `${i === 0 ? 'M' : 'L'}${p0[0].toFixed(2)},${p0[1].toFixed(2)} Q${c[0].toFixed(2)},${c[1].toFixed(2)} ${p1[0].toFixed(2)},${p1[1].toFixed(2)} `
  }
  return (
    <div className={cx('relative grid aspect-square place-items-center', className)}>
      <svg aria-hidden viewBox="-6 -6 212 212" className={cx('absolute inset-0 size-full drop-shadow-[0_6px_0_rgb(0_0_0/0.18)]', spin && 'animate-spin-slow')}>
        <path d={d + 'Z'} fill="var(--color-tangerine)" />
        <circle cx="100" cy="100" r="76" fill="none" stroke="var(--color-ink)" strokeWidth="1.6" strokeDasharray="3 5" />
      </svg>
      <div className="relative text-center text-ink">
        <div className="display text-[clamp(2.1rem,4.6vw,3.9rem)]">{big}</div>
        <div className="mt-1 text-[clamp(0.8rem,1.3vw,1.15rem)] font-medium">{small}</div>
      </div>
    </div>
  )
}
