import { cx } from '../lib/cx'
import { useCurrency, type Currency } from '../lib/currency'

/** Chuyển đổi hiển thị giá VNĐ / USD. */
export function CurrencySwitch({ tone = 'light', className }: { tone?: 'light' | 'ink'; className?: string }) {
  const { currency, setCurrency } = useCurrency()
  const item = (c: Currency, label: string) => (
    <button
      type="button"
      aria-pressed={currency === c}
      onClick={() => setCurrency(c)}
      className={cx(
        'eyebrow inline-flex min-h-10 items-center rounded-[var(--radius-xs)] px-0.5 !text-[14px] transition-colors duration-[var(--duration-fast)]',
        tone === 'light'
          ? currency === c
            ? 'text-white'
            : 'text-white/70 hover:text-white'
          : currency === c
            ? 'text-ink'
            : 'text-muted hover:text-ink',
      )}
    >
      {label}
    </button>
  )
  return (
    <div role="group" aria-label="Hiển thị giá theo đơn vị" className={cx('inline-flex items-center gap-1.5', tone === 'light' && 'on-dark', className)}>
      {item('VND', 'VNĐ')}
      <span aria-hidden className={tone === 'light' ? 'text-white/60' : 'text-faint'}>
        /
      </span>
      {item('USD', 'USD')}
    </div>
  )
}
