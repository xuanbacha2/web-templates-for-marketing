import { ChevronDown, Search as SearchIcon } from 'lucide-react'
import { useId, type FormEvent } from 'react'

import { LOCATIONS, PRICE_BANDS, PROPERTY_TYPES, ROOMS, SEARCH_BAR } from '../content'
import { cx } from '../lib/cx'
import type { Search } from '../lib/search'

/** One field of the black bar: a small grey label over a native select. */
export function BarSelect({
  label,
  value,
  onChange,
  options,
  className,
  disabled,
  ...rest
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: readonly { id: string; label: string }[]
  className?: string
  disabled?: boolean
  'data-force'?: string
}) {
  const id = useId()
  return (
    <div className={cx('group relative flex min-w-0 flex-col justify-center', className)} data-force={rest['data-force']}>
      <label htmlFor={id} className="mb-1.5 text-[0.875rem] leading-none text-night-muted">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="peer h-10 w-full cursor-pointer appearance-none truncate border-b border-transparent bg-transparent pr-8 text-[1.0625rem] leading-none text-white transition-colors hover:border-night-muted group-data-[force=hover]:border-night-muted focus-visible:border-white group-data-[force=focus]:border-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-[1.125rem] [&>option]:bg-night [&>option]:text-white"
        >
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-1 size-4 -translate-y-1/2 text-white transition-transform peer-focus-visible:rotate-180" aria-hidden />
      </div>
    </div>
  )
}

/**
 * The reference's black search bar: location, price, type, rooms and Search.
 * `value` is the whole search; the parent owns it (the URL on /search).
 */
export function SearchBar({
  value,
  onChange,
  onSubmit,
  className,
  submitLabel = SEARCH_BAR.submit,
}: {
  value: Search
  onChange: (next: Search) => void
  onSubmit: () => void
  className?: string
  submitLabel?: string
}) {
  const set = (patch: Partial<Search>) => onChange({ ...value, ...patch })
  const commercial = value.mode === 'commercial'
  const types = PROPERTY_TYPES.filter((t) => (commercial ? ['any', 'office', 'retail'].includes(t.id) : !['office', 'retail'].includes(t.id)))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit()
  }
  return (
    <form role="search" aria-label="Tìm bất động sản" onSubmit={submit} className={cx('on-dark bg-night text-white', className)}>
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-8 md:grid-cols-4 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(9rem,0.9fr)] lg:gap-x-[2.6%] lg:px-[4.2%] lg:py-0">
        <BarSelect className="lg:h-[7rem]" label={SEARCH_BAR.location} value={value.location} onChange={(location) => set({ location })} options={LOCATIONS} />
        <BarSelect className="lg:h-[7rem]" label={SEARCH_BAR.price} value={value.price} onChange={(price) => set({ price })} options={PRICE_BANDS[value.mode]} />
        <BarSelect
          className="lg:h-[7rem]"
          label={SEARCH_BAR.type}
          value={types.some((t) => t.id === value.type) ? value.type : 'any'}
          onChange={(type) => set({ type })}
          options={types}
        />
        <BarSelect className="lg:h-[7rem]" label={SEARCH_BAR.rooms} value={value.rooms} onChange={(rooms) => set({ rooms })} options={ROOMS} disabled={commercial} />
        <button
          type="submit"
          className="col-span-2 inline-flex h-12 items-center justify-center gap-3 bg-signal text-[1.25rem] font-normal text-ink transition-colors hover:bg-white md:col-span-4 lg:col-span-1 lg:h-auto lg:justify-end lg:bg-transparent lg:pr-[9%] lg:text-[1.375rem] lg:text-white lg:hover:bg-transparent lg:hover:text-signal"
        >
          <SearchIcon className="size-5 lg:size-[1.35rem]" strokeWidth={1.6} aria-hidden />
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
