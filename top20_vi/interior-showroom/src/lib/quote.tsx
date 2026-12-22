import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { PRODUCTS } from '../content'
import { readJson, writeJson } from './storage'

const KEY = 'halde:quote-list'

export type QuoteItem = { slug: string; finish: string; qty: number }

type QuoteApi = {
  items: QuoteItem[]
  count: number
  add: (item: QuoteItem) => void
  setQty: (slug: string, finish: string, qty: number) => void
  remove: (slug: string, finish: string) => void
  clear: () => void
  has: (slug: string) => boolean
}

const QuoteContext = createContext<QuoteApi | null>(null)

const clean = (raw: unknown): QuoteItem[] =>
  Array.isArray(raw)
    ? raw.filter(
        (it): it is QuoteItem =>
          !!it &&
          typeof it === 'object' &&
          PRODUCTS.some((p) => p.slug === it.slug && p.finishes.some((f) => f.name === it.finish)) &&
          Number.isInteger(it.qty) &&
          it.qty >= 1 &&
          it.qty <= 20,
      )
    : []

/** The visitor's quote list, kept in localStorage across reloads. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>(() => clean(readJson(KEY, [])))
  useEffect(() => writeJson(KEY, items), [items])
  const same = (a: QuoteItem, slug: string, finish: string) => a.slug === slug && a.finish === finish

  const add = useCallback((item: QuoteItem) => {
    setItems((list) => {
      const hit = list.find((a) => same(a, item.slug, item.finish))
      if (hit) return list.map((a) => (a === hit ? { ...a, qty: Math.min(20, a.qty + item.qty) } : a))
      return [...list, item]
    })
  }, [])
  const setQty = useCallback((slug: string, finish: string, qty: number) => {
    setItems((list) => list.map((a) => (same(a, slug, finish) ? { ...a, qty: Math.max(1, Math.min(20, qty)) } : a)))
  }, [])
  const remove = useCallback((slug: string, finish: string) => setItems((list) => list.filter((a) => !same(a, slug, finish))), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<QuoteApi>(
    () => ({ items, count: items.reduce((n, a) => n + a.qty, 0), add, setQty, remove, clear, has: (slug) => items.some((a) => a.slug === slug) }),
    [items, add, setQty, remove, clear],
  )
  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider')
  return ctx
}
