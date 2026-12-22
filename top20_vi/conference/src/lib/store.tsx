import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { TierId } from '../shared/tickets'
import { readJson, writeJson } from './storage'

// Everything the site promises to remember lives here, in localStorage:
// the sessions a visitor saved and the (demo) orders they placed.
const SAVED_KEY = 'assembly.saved.v1'
const ORDERS_KEY = 'assembly.orders.v1'

export type Order = {
  ref: string
  tier: TierId
  qty: number
  name: string
  email: string
  company?: string
  total: number
  discount: number
  fees: number
  promo?: string
  last4: string
  createdAt: string
}

type Store = {
  saved: string[]
  isSaved: (id: string) => boolean
  toggleSaved: (id: string) => boolean
  clearSaved: () => void
  orders: Order[]
  addOrder: (o: Order) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(() => readJson<string[]>(SAVED_KEY, []))
  const [orders, setOrders] = useState<Order[]>(() => readJson<Order[]>(ORDERS_KEY, []))
  useEffect(() => writeJson(SAVED_KEY, saved), [saved])
  useEffect(() => writeJson(ORDERS_KEY, orders), [orders])
  // Keep tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === SAVED_KEY) setSaved(readJson<string[]>(SAVED_KEY, []))
      if (e.key === ORDERS_KEY) setOrders(readJson<Order[]>(ORDERS_KEY, []))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])
  const isSaved = useCallback((id: string) => saved.includes(id), [saved])
  const toggleSaved = useCallback(
    (id: string) => {
      const next = !saved.includes(id)
      setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
      return next
    },
    [saved],
  )
  const value = useMemo<Store>(
    () => ({
      saved,
      isSaved,
      toggleSaved,
      clearSaved: () => setSaved([]),
      orders,
      addOrder: (o) => setOrders((list) => [o, ...list]),
    }),
    [saved, isSaved, toggleSaved, orders],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}
