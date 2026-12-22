import { useSyncExternalStore } from 'react'

// Everything the visitor does is kept in this browser's localStorage under
// one key, so a reload keeps their shortlist, charter requests, last search
// and booking draft.
export type Booking = {
  reference: string
  yacht: string
  from: string
  to: string
  guests: number
  port: string
  total: number
  deposit: number
  status: 'requested' | 'cancelled'
  createdAt: string
}
export type Search = { location: string; from: string; to: string; type: string; price: string }
export type Draft = {
  yacht: string
  from: string
  to: string
  guests: number
  port: string
  catering: string
  crew: string[]
  toys: string[]
  services: string[]
  firstName: string
  lastName: string
  email: string
  phone: string
  country: string
  occasion: string
  notes: string
  agree: boolean
  step: number
}
export type Sent = { kind: 'enquiry' | 'listing' | 'application'; reference: string; label: string; createdAt: string }

export type State = {
  shortlist: string[]
  bookings: Booking[]
  search: Search | null
  draft: Draft | null
  sent: Sent[]
  newsletter: boolean
}

const KEY = 'songxanh:v1'
const empty: State = { shortlist: [], bookings: [], search: null, draft: null, sent: [], newsletter: false }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...empty, ...JSON.parse(raw) } : empty
  } catch {
    return empty
  }
}

let state = typeof window === 'undefined' ? empty : load()
const listeners = new Set<() => void>()

export function update(fn: (s: State) => State) {
  state = fn(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage full or blocked: keep the in-memory copy */
  }
  listeners.forEach((l) => l())
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => select(state),
    () => select(empty),
  )
}

export function toggleShortlist(slug: string) {
  update((s) => ({ ...s, shortlist: s.shortlist.includes(slug) ? s.shortlist.filter((x) => x !== slug) : [...s.shortlist, slug] }))
}

export const now = () => new Date().toISOString()
