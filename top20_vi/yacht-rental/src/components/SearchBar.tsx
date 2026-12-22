import { CalendarDays, Triangle } from 'lucide-react'
import { useCallback, useId, useState, type FormEvent, type ReactNode } from 'react'

import { destinations, priceRanges, yachtTypes } from '../content'
import { cx } from '../lib/cx'
import { dotted } from '../lib/format'
import type { Search } from '../lib/store'
import { Button } from './Button'
import { Calendar } from './Calendar'
import { Popover } from './Popover'

const caret = <Triangle aria-hidden fill="currentColor" strokeWidth={0} className="pointer-events-none size-[9px] rotate-180" />

function Cell({ label, htmlFor, children, className }: { label: string; htmlFor?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx('relative flex min-w-0 flex-col justify-center gap-[7px] border-line px-4 py-3.5 lg:px-[22px] lg:py-0', className)}>
      {htmlFor ? (
        <label htmlFor={htmlFor} className="text-[14px] leading-none text-muted">
          {label}
        </label>
      ) : (
        <span className="text-[14px] leading-none text-muted">{label}</span>
      )}
      {children}
    </div>
  )
}

function Select({ id, value, onChange, options, showCaret = true }: { id: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; showCaret?: boolean }) {
  return (
    <div className="relative flex max-w-full items-center self-start">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="h-10 max-w-full min-w-0 cursor-pointer lg:h-7 truncate bg-transparent pr-[22px] text-[16px] leading-none text-ink [field-sizing:content] focus-visible:outline-offset-4">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {showCaret && <span className="pointer-events-none absolute right-0.5 text-ink">{caret}</span>}
    </div>
  )
}

/** Thanh tìm kiếm du thuyền: vịnh biển, ngày đi, loại tàu, ngân sách. */
export function SearchBar({ value, onChange, onSubmit, submitLabel = 'Tìm du thuyền', className, busy }: { value: Search; onChange: (s: Search) => void; onSubmit: (s: Search) => void; submitLabel?: string; className?: string; busy?: boolean }) {
  const id = useId()
  const [open, setOpen] = useState<'' | 'from' | 'to'>('')
  const close = useCallback(() => setOpen(''), [])
  const set = (patch: Partial<Search>) => onChange({ ...value, ...patch })

  function submit(e: FormEvent) {
    e.preventDefault()
    onSubmit(value)
  }

  const dateButton = (which: 'from' | 'to') => (
    <button
      type="button"
      data-popover-anchor
      aria-haspopup="dialog"
      aria-expanded={open === which}
      aria-label={`${which === 'from' ? 'Ngày lên tàu' : 'Ngày cập bến'}: ${value[which] ? dotted(value[which]) : 'linh hoạt'}. Đổi ngày`}
      onClick={() => setOpen(open ? '' : which)}
      className="flex h-10 items-center gap-2 text-left lg:h-7 text-[16px] leading-none text-ink tabular-nums focus-visible:outline-offset-4"
    >
      {value[which] ? dotted(value[which]) : <span className="text-muted">Chọn ngày</span>}
      <CalendarDays aria-hidden strokeWidth={1.5} className="size-4 text-muted lg:hidden" />
    </button>
  )

  return (
    <form role="search" aria-label="Tìm du thuyền" onSubmit={submit} className={cx('relative grid grid-cols-2 bg-shell shadow-bar lg:flex lg:h-[95px] lg:items-center lg:pr-6', className)}>
      <Cell label="Vịnh biển" htmlFor={`${id}-loc`} className="col-span-2 border-b lg:w-[215px] lg:border-b-0">
        <Select id={`${id}-loc`} value={value.location} onChange={(v) => set({ location: v })} options={[{ value: 'any', label: 'Tất cả 6 vịnh' }, ...destinations.map((d) => ({ value: d.slug, label: d.name }))]} />
      </Cell>
      <span aria-hidden className="hidden h-[58px] w-px bg-line lg:block" />
      <Cell label="Lên tàu" className="border-b lg:w-[156px] lg:border-b-0">
        {dateButton('from')}
      </Cell>
      <span aria-hidden className="hidden h-[58px] w-px bg-line lg:block" />
      <Cell label="Cập bến" className="border-b border-l lg:w-[156px] lg:border-b-0 lg:border-l-0">
        {dateButton('to')}
      </Cell>
      <span aria-hidden className="hidden h-[58px] w-px bg-line lg:block" />
      <Cell label="Loại du thuyền" htmlFor={`${id}-type`} className="col-span-2 border-b lg:w-[205px] lg:border-b-0">
        <Select id={`${id}-type`} value={value.type} onChange={(v) => set({ type: v })} options={[{ value: 'any', label: 'Mọi loại tàu' }, ...yachtTypes.map((t) => ({ value: t, label: t }))]} />
      </Cell>
      <span aria-hidden className="hidden h-[58px] w-px bg-line lg:block" />
      <Cell label="Ngân sách / ngày" htmlFor={`${id}-price`} className="col-span-2 border-b lg:flex-1 lg:border-b-0">
        <Select id={`${id}-price`} value={value.price} onChange={(v) => set({ price: v })} options={priceRanges.map((p) => ({ value: p.id, label: p.label }))} showCaret={false} />
      </Cell>
      <div className="col-span-2 p-4 lg:p-0">
        <Button type="submit" variant="solid" loading={busy} className="w-full lg:w-auto lg:min-w-[144px] lg:px-5">
          {submitLabel}
        </Button>
      </div>
      <Popover open={!!open} onClose={close} label="Chọn ngày hải trình" className="top-full left-0 mt-2 w-full max-w-[720px] lg:left-[172px]">
        <Calendar
          value={{ from: value.from, to: value.to }}
          onChange={(r) => {
            set({ from: r.from, to: r.to })
            if (r.to) window.setTimeout(close, 180)
          }}
        />
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <Button type="button" variant="ghost" size="sm" onClick={() => set({ from: '', to: '' })}>
            Xóa ngày
          </Button>
          <Button type="button" variant="solid" size="sm" onClick={close}>
            Xong
          </Button>
        </div>
      </Popover>
    </form>
  )
}
