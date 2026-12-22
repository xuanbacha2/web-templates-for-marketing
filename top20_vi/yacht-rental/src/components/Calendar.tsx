import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { cx } from '../lib/cx'
import { addDays, iso, nights, parse, today } from '../shared/dates'

export type Range = { from: string; to: string }

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

function monthStart(s: string) {
  return `${s.slice(0, 7)}-01`
}
function addMonths(s: string, n: number) {
  const d = parse(monthStart(s))
  d.setUTCMonth(d.getUTCMonth() + n)
  return iso(d)
}
function monthLabel(s: string) {
  const raw = parse(s).toLocaleDateString('vi-VN', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  return raw.charAt(0).toUpperCase() + raw.slice(1)
}
function weeks(first: string) {
  const d = parse(first)
  const offset = (d.getUTCDay() + 6) % 7
  const start = addDays(first, -offset)
  const month = first.slice(0, 7)
  const out: (string | null)[][] = []
  for (let w = 0; w < 6; w++) {
    const row: (string | null)[] = []
    for (let i = 0; i < 7; i++) {
      const day = addDays(start, w * 7 + i)
      row.push(day.slice(0, 7) === month ? day : null)
    }
    if (row.some(Boolean)) out.push(row)
  }
  return out
}

/**
 * A range calendar over nights. A booked night can't start a stay, but its
 * morning can end one. Arrow keys move by day and week, Page Up/Down by month.
 */
export function Calendar({ value, onChange, isBooked = () => false, months = 2, min = today(), label = 'Chọn ngày thuê tàu' }: { value: Range; onChange: (r: Range) => void; isBooked?: (d: string) => boolean; months?: 1 | 2; min?: string; label?: string }) {
  const [view, setView] = useState(() => monthStart(value.from || min))
  const [focus, setFocus] = useState(() => value.from || min)
  const [hover, setHover] = useState('')
  const gridRef = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  const canStart = (d: string) => d >= min && !isBooked(d)
  // The first booked night after `from` limits how far the stay can run.
  const limit = useMemo(() => {
    if (!value.from || value.to) return ''
    for (let d = value.from, i = 0; i < 120; i++, d = addDays(d, 1)) if (isBooked(d)) return d
    return ''
  }, [value.from, value.to, isBooked])
  const canEnd = (d: string) => !!value.from && !value.to && d > value.from && (!limit || d <= limit)

  function pick(d: string) {
    if (value.from && !value.to && canEnd(d)) onChange({ from: value.from, to: d })
    else if (canStart(d)) onChange({ from: d, to: '' })
  }

  const end = value.to || (value.from && hover && canEnd(hover) ? hover : '')
  const inRange = (d: string) => !!value.from && !!end && d > value.from && d < end

  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${focus}"]`)?.focus()
  }, [focus, view])

  function onKey(e: KeyboardEvent) {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
    let next = ''
    if (e.key in step) next = addDays(focus, step[e.key])
    else if (e.key === 'PageUp') next = addMonths(focus, -1).slice(0, 8) + focus.slice(8)
    else if (e.key === 'PageDown') next = addMonths(focus, 1).slice(0, 8) + focus.slice(8)
    else if (e.key === 'Home') next = addDays(focus, -((parse(focus).getUTCDay() + 6) % 7))
    else if (e.key === 'End') next = addDays(focus, 6 - ((parse(focus).getUTCDay() + 6) % 7))
    if (!next) return
    e.preventDefault()
    if (iso(parse(next)) !== next) next = addDays(monthStart(next), 27)
    moved.current = true
    setFocus(next)
    const lastVisible = addMonths(view, months - 1)
    if (next < view) setView(monthStart(next))
    else if (monthStart(next) > lastVisible) setView(addMonths(monthStart(next), -(months - 1)))
  }

  const shown = Array.from({ length: months }, (_, i) => addMonths(view, i))
  const canPrev = view > monthStart(min)
  const nav = 'grid size-10 shrink-0 place-items-center border border-line bg-shell text-ink transition-colors hov:border-ink disabled:cursor-not-allowed disabled:text-faint disabled:opacity-60'

  return (
    <div className="w-full" aria-label={label} role="group">
      <div className="mb-4 flex items-center justify-between">
        <button type="button" className={nav} onClick={() => setView(addMonths(view, -1))} disabled={!canPrev} aria-label="Tháng trước">
          <ChevronLeft aria-hidden className="size-4" />
        </button>
        <p aria-live="polite" className="text-[15px] font-medium text-ink">
          {monthLabel(shown[0])}
          {months === 2 && <span className="hidden md:inline"> – {monthLabel(shown[1])}</span>}
        </p>
        <button type="button" className={nav} onClick={() => setView(addMonths(view, 1))} aria-label="Tháng sau">
          <ChevronRight aria-hidden className="size-4" />
        </button>
      </div>
      <div ref={gridRef} onKeyDown={onKey} onMouseLeave={() => setHover('')} className={cx('grid gap-8', months === 2 && 'md:grid-cols-2')}>
        {shown.map((m, mi) => (
          <div key={m} className={cx(mi === 1 && 'hidden md:block')}>
            <p className="mb-3 text-center font-serif text-[22px] text-ink">{monthLabel(m)}</p>
            <div className="grid grid-cols-7 text-center text-[13px] text-muted" aria-hidden>
              {WEEKDAYS.map((w) => (
                <span key={w} className="pb-2">
                  {w}
                </span>
              ))}
            </div>
            {weeks(m).map((row, ri) => (
              <div key={ri} className="grid grid-cols-7">
                {row.map((d, di) => {
                  if (!d) return <span key={di} />
                  const booked = isBooked(d)
                  const past = d < min
                  const selectable = (value.from && !value.to ? canEnd(d) : false) || canStart(d)
                  const isFrom = d === value.from
                  const isTo = d === end && !!end
                  const between = inRange(d)
                  const state = isFrom ? ', ngày lên tàu' : isTo ? ', ngày cập bến' : between ? ', trong hải trình' : booked ? ', đã có lịch' : past ? ', không khả dụng' : ''
                  return (
                    <button
                      key={d}
                      type="button"
                      data-day={d}
                      data-autofocus={d === focus || undefined}
                      tabIndex={d === focus ? 0 : -1}
                      aria-disabled={!selectable || undefined}
                      aria-pressed={isFrom || isTo}
                      aria-label={`${parse(d).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}${state}`}
                      onClick={() => {
                        setFocus(d)
                        pick(d)
                      }}
                      onMouseEnter={() => setHover(d)}
                      onFocus={() => setFocus(d)}
                      className={cx(
                        'relative h-11 text-[15px] tabular-nums transition-colors duration-100 focus-visible:z-10 focus-visible:outline-offset-[-2px]',
                        isFrom || isTo
                          ? 'bg-ink text-paper'
                          : between
                            ? 'bg-paper-2 text-ink'
                            : booked && !past
                              ? 'cursor-not-allowed bg-booked text-muted line-through decoration-muted/70'
                              : past
                                ? 'cursor-not-allowed text-faint/70'
                                : selectable
                                  ? 'text-ink hov:bg-paper-2'
                                  : 'cursor-not-allowed text-faint',
                        d === today() && !isFrom && !isTo && 'font-semibold underline underline-offset-4',
                      )}
                    >
                      {Number(d.slice(8))}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 border border-line bg-shell" /> Còn lịch
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 bg-booked" /> Đã có lịch
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 bg-ink" /> Ngày bạn chọn
        </span>
      </div>
    </div>
  )
}

/** Nights in `[from, to)` that are booked. */
export function clashes(r: Range, isBooked: (d: string) => boolean) {
  return r.from && r.to ? nights(r.from, r.to).filter(isBooked) : []
}
