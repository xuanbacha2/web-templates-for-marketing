import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { RateId } from '../shared/pricing'

// Everything a guest books on this device, kept in localStorage so a reload
// (or a later visit) shows it on /stays. The Worker validates and returns the
// reference; it stores nothing.

export type Booking = {
  kind: 'room'
  reference: string
  room: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  rate: RateId
  offer?: string
  total: number
  name: string
  email: string
  createdAt: string
  status: 'confirmed' | 'cancelled'
}
export type TableBooking = { kind: 'table'; reference: string; venue: string; date: string; time: string; party: number; name: string; email: string; createdAt: string; status: 'confirmed' | 'cancelled' }
export type SpaBooking = { kind: 'spa'; reference: string; treatment: string; date: string; time: string; name: string; email: string; createdAt: string; status: 'confirmed' | 'cancelled' }
export type AnyBooking = Booking | TableBooking | SpaBooking

type State = { bookings: AnyBooking[]; saved: string[] }
const KEY = 'tadung:stays:v1'
const EMPTY: State = { bookings: [], saved: [] }

function read(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<State>
    return { bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [], saved: Array.isArray(parsed.saved) ? parsed.saved : [] }
  } catch {
    return EMPTY
  }
}

type Ctx = State & {
  add: (b: AnyBooking) => void
  cancel: (reference: string) => void
  remove: (reference: string) => void
  toggleSaved: (id: string) => boolean
  isSaved: (id: string) => boolean
  find: (reference: string) => AnyBooking | undefined
}
const StaysContext = createContext<Ctx | null>(null)

export function StaysProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(read)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable */
    }
  }, [state])
  // Another tab booked something: pick it up.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === KEY && setState(read())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((b: AnyBooking) => setState((s) => ({ ...s, bookings: [b, ...s.bookings] })), [])
  const cancel = useCallback(
    (reference: string) =>
      setState((s) => ({ ...s, bookings: s.bookings.map((b) => (b.reference === reference ? { ...b, status: 'cancelled' as const } : b)) })),
    [],
  )
  const remove = useCallback((reference: string) => setState((s) => ({ ...s, bookings: s.bookings.filter((b) => b.reference !== reference) })), [])
  const value = useMemo<Ctx>(
    () => ({
      ...state,
      add,
      cancel,
      remove,
      toggleSaved: (id) => {
        const added = !state.saved.includes(id)
        setState((s) => ({ ...s, saved: added ? [...s.saved, id] : s.saved.filter((x) => x !== id) }))
        return added
      },
      isSaved: (id) => state.saved.includes(id),
      find: (reference) => state.bookings.find((b) => b.reference.toUpperCase() === reference.trim().toUpperCase()),
    }),
    [state, add, cancel, remove],
  )
  return <StaysContext.Provider value={value}>{children}</StaysContext.Provider>
}

export function useStays() {
  const ctx = useContext(StaysContext)
  if (!ctx) throw new Error('useStays needs <StaysProvider>')
  return ctx
}
