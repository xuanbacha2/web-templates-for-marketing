import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { ALL_DISHES, TAKEAWAY } from '../content'
import type { BagLine } from '../shared/validation'

// Everything this site remembers lives in localStorage under these keys:
// plans (reservations, chef's table requests, event seats), the takeaway bag,
// recent takeaway orders and the wine shortlist. Swap these for API calls when
// bookings live in a real system.

export const KEYS = {
  plans: 'bep-nha-moc:plans',
  bag: 'bep-nha-moc:bag',
  orders: 'bep-nha-moc:orders',
  shortlist: 'bep-nha-moc:wine-shortlist',
  subscribed: 'bep-nha-moc:subscribed',
}

export type Plan = {
  reference: string
  kind: 'table' | 'chefs-table' | 'event'
  title: string
  date: string
  time: string
  party: number
  name: string
  email: string
  detail?: string
  createdAt: number
  status: 'confirmed' | 'requested' | 'cancelled'
}

export type Order = { reference: string; day: string; time: string; total: number; count: number; createdAt: number }

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? undefined : JSON.parse(raw)
  } catch {
    return undefined
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: the value lasts for this visit */
  }
}

/** A value persisted in localStorage and kept in sync across tabs. */
export function useStoredState<T>(key: string, initial: T, guard: (v: unknown) => boolean = () => true) {
  const [value, setValue] = useState<T>(() => {
    const v = read(key)
    return v !== undefined && guard(v) ? (v as T) : initial
  })
  useEffect(() => write(key, value), [key, value])
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return
      const v = read(key)
      setValue(v !== undefined && guard(v) ? (v as T) : initial)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return [value, setValue] as const
}

type Store = {
  plans: Plan[]
  addPlan: (p: Plan) => void
  cancelPlan: (reference: string) => void
  bag: BagLine[]
  bagCount: number
  setQty: (id: string, qty: number) => void
  clearBag: () => void
  orders: Order[]
  addOrder: (o: Order) => void
  shortlist: string[]
  toggleWine: (id: string) => void
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [plans, setPlans] = useStoredState<Plan[]>(KEYS.plans, [], Array.isArray)
  const [bagRaw, setBag] = useStoredState<BagLine[]>(KEYS.bag, [], Array.isArray)
  const [orders, setOrders] = useStoredState<Order[]>(KEYS.orders, [], Array.isArray)
  const [shortlist, setShortlist] = useStoredState<string[]>(KEYS.shortlist, [], Array.isArray)

  // Drop anything in a stored bag that is no longer on the takeaway menu.
  const bag = useMemo(() => bagRaw.filter((l) => ALL_DISHES.some((d) => d.id === l.id && d.takeaway) && l.qty > 0), [bagRaw])
  const bagCount = bag.reduce((n, l) => n + l.qty, 0)

  const addPlan = useCallback((p: Plan) => setPlans((list) => [p, ...list]), [setPlans])
  const cancelPlan = useCallback(
    (ref: string) => setPlans((list) => list.map((p) => (p.reference === ref ? { ...p, status: 'cancelled' as const } : p))),
    [setPlans],
  )
  const setQty = useCallback(
    (id: string, qty: number) =>
      setBag((list) => {
        const others = list.filter((l) => l.id !== id)
        const count = others.reduce((n, l) => n + l.qty, 0)
        const q = Math.max(0, Math.min(20, qty, TAKEAWAY.maxItems - count))
        if (q === 0) return others
        if (!list.some((l) => l.id === id)) return [...list, { id, qty: q }]
        return list.map((l) => (l.id === id ? { id, qty: q } : l))
      }),
    [setBag],
  )
  const clearBag = useCallback(() => setBag([]), [setBag])
  const addOrder = useCallback((o: Order) => setOrders((list) => [o, ...list].slice(0, 5)), [setOrders])
  const toggleWine = useCallback(
    (id: string) => setShortlist((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    [setShortlist],
  )

  const value = useMemo(
    () => ({ plans, addPlan, cancelPlan, bag, bagCount, setQty, clearBag, orders, addOrder, shortlist, toggleWine }),
    [plans, addPlan, cancelPlan, bag, bagCount, setQty, clearBag, orders, addOrder, shortlist, toggleWine],
  )
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
