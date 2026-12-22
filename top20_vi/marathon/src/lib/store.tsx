import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { GoalId } from '../content'
import type { AddOnId, DistanceId } from '../shared/race'
import { readJson, writeJson } from './storage'

// Everything the visitor does is kept in localStorage under these keys, so a
// reload keeps entries, tracked runners, training progress and sign-ups.
export const KEYS = {
  entries: 'hcm.entries.v1',
  tracked: 'hcm.tracked.v1',
  plan: 'hcm.plan.v1',
  volunteers: 'hcm.volunteers.v1',
  charity: 'hcm.charity.v1',
  subscribed: 'hcm.subscribed.v1',
} as const

export type Entry = { ref: string; bib: number; wave: string; start: string; total: number; distance: DistanceId; firstName: string; lastName: string; email: string; predicted: string; addOns: AddOnId[]; createdAt: string }
export type Plan = { goal: GoalId; done: string[] } | null
export type VolunteerShift = { ref: string; name: string; role: string; shift: string; group: number; createdAt: string }
export type CharityApp = { ref: string; charity: string; distance: 'marathon' | 'half'; pledge: number; name: string; createdAt: string }

type Store = {
  entries: Entry[]
  addEntry: (e: Entry) => void
  tracked: number[]
  toggleTracked: (bib: number) => void
  plan: Plan
  setPlan: (p: Plan) => void
  toggleDone: (id: string) => void
  volunteers: VolunteerShift[]
  addVolunteer: (v: VolunteerShift) => void
  removeVolunteer: (ref: string) => void
  charityApps: CharityApp[]
  addCharityApp: (a: CharityApp) => void
  subscribed: boolean
  setSubscribed: (v: boolean) => void
}

const Ctx = createContext<Store | null>(null)

function usePersisted<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readJson(key, fallback))
  useEffect(() => writeJson(key, value), [key, value])
  return [value, setValue] as const
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = usePersisted<Entry[]>(KEYS.entries, [])
  const [tracked, setTracked] = usePersisted<number[]>(KEYS.tracked, [])
  const [plan, setPlan] = usePersisted<Plan>(KEYS.plan, null)
  const [volunteers, setVolunteers] = usePersisted<VolunteerShift[]>(KEYS.volunteers, [])
  const [charityApps, setCharityApps] = usePersisted<CharityApp[]>(KEYS.charity, [])
  const [subscribed, setSubscribed] = usePersisted<boolean>(KEYS.subscribed, false)

  const toggleTracked = useCallback((bib: number) => setTracked((t) => (t.includes(bib) ? t.filter((b) => b !== bib) : [...t, bib].slice(-12))), [setTracked])
  const toggleDone = useCallback((id: string) => setPlan((p) => (p ? { ...p, done: p.done.includes(id) ? p.done.filter((x) => x !== id) : [...p.done, id] } : p)), [setPlan])

  const value = useMemo<Store>(
    () => ({
      entries,
      addEntry: (e) => setEntries((list) => [e, ...list]),
      tracked,
      toggleTracked,
      plan,
      setPlan,
      toggleDone,
      volunteers,
      addVolunteer: (v) => setVolunteers((list) => [v, ...list]),
      removeVolunteer: (ref) => setVolunteers((list) => list.filter((v) => v.ref !== ref)),
      charityApps,
      addCharityApp: (a) => setCharityApps((list) => [a, ...list]),
      subscribed,
      setSubscribed,
    }),
    [entries, tracked, plan, volunteers, charityApps, subscribed, setEntries, toggleTracked, setPlan, toggleDone, setVolunteers, setCharityApps, setSubscribed],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}
