import { RACE_DATE_ISO } from '../shared/race'
import { useCountdown } from '../lib/useCountdown'
import { cx } from '../lib/cx'

/** Bộ đếm ngược Ngày / Giờ / Phút / Giây tới giờ xuất phát 03:30. */
export function Countdown({ className, dateLabel, timeLabel }: { className?: string; dateLabel: string; timeLabel: string }) {
  const t = useCountdown(RACE_DATE_ISO)
  const units = [
    { v: t.days, l: 'Ngày' },
    { v: t.hours, l: 'Giờ' },
    { v: t.mins, l: 'Phút' },
    { v: t.secs, l: 'Giây' },
  ]
  return (
    <div className={cx('flex flex-col justify-center gap-1 rounded-[var(--radius-lg)] bg-tint px-5 py-4', className)}>
      <div role="timer" aria-label={`Còn ${t.days} ngày, ${t.hours} giờ và ${t.mins} phút tới giờ xuất phát`} className="grid grid-cols-4 gap-1 border-b border-[#c9cdee] pb-3 text-center">
        {units.map((u) => (
          <div key={u.l}>
            <div aria-hidden className="tabular text-[1.15rem] leading-none font-semibold text-ink">
              {u.v}
            </div>
            <div aria-hidden className="mt-2 text-[0.66rem] font-medium tracking-[0.04em] text-muted uppercase">
              {u.l}
            </div>
          </div>
        ))}
      </div>
      <p className="pt-3 text-[0.9rem] leading-snug text-ink">
        {dateLabel}
        <br />
        {timeLabel}
      </p>
    </div>
  )
}
