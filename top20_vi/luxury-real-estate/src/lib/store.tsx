import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { Search } from './search'

// What a visitor keeps on this device: saved homes, saved searches (with an
// optional email alert) and the enquiries they have sent. All in localStorage,
// so a reload or a later visit shows them on /saved.

export type SavedSearch = { id: string; name: string; search: Search; alert: boolean; email?: string; createdAt: string }
export type SentEnquiry = { reference: string; kind: string; subject: string; to: string; createdAt: string; when?: string }

type State = { homes: string[]; searches: SavedSearch[]; enquiries: SentEnquiry[] }
const KEY = 'crestmoor:saved:v1'
const EMPTY: State = { homes: [], searches: [], enquiries: [] }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const s = JSON.parse(raw) as Partial<State>
    return {
      homes: Array.isArray(s.homes) ? s.homes.filter((x) => typeof x === 'string') : [],
      searches: Array.isArray(s.searches) ? s.searches : [],
      enquiries: Array.isArray(s.enquiries) ? s.enquiries : [],
    }
  } catch {
    return EMPTY
  }
}

type Ctx = State & {
  isSaved: (id: string) => boolean
  toggleHome: (id: string) => boolean
  addSearch: (s: Omit<SavedSearch, 'id' | 'createdAt'>) => SavedSearch
  updateSearch: (id: string, patch: Partial<SavedSearch>) => void
  removeSearch: (id: string) => void
  addEnquiry: (e: SentEnquiry) => void
  clearAll: () => void
}

const StoreContext = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Private mode or full storage: keep working in memory.
    }
  }, [state])

  // Keep tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === KEY && setState(load())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const isSaved = useCallback((id: string) => state.homes.includes(id), [state.homes])
  const toggleHome = useCallback(
    (id: string) => {
      const next = !state.homes.includes(id)
      setState((s) => ({ ...s, homes: next ? [id, ...s.homes.filter((h) => h !== id)] : s.homes.filter((h) => h !== id) }))
      return next
    },
    [state.homes],
  )
  const addSearch = useCallback((s: Omit<SavedSearch, 'id' | 'createdAt'>) => {
    const saved: SavedSearch = { ...s, id: `s${Date.now().toString(36)}`, createdAt: new Date().toISOString() }
    setState((st) => ({ ...st, searches: [saved, ...st.searches] }))
    return saved
  }, [])
  const updateSearch = useCallback((id: string, patch: Partial<SavedSearch>) => {
    setState((st) => ({ ...st, searches: st.searches.map((s) => (s.id === id ? { ...s, ...patch } : s)) }))
  }, [])
  const removeSearch = useCallback((id: string) => setState((st) => ({ ...st, searches: st.searches.filter((s) => s.id !== id) })), [])
  const addEnquiry = useCallback((e: SentEnquiry) => setState((st) => ({ ...st, enquiries: [e, ...st.enquiries].slice(0, 30) })), [])
  const clearAll = useCallback(() => setState(EMPTY), [])

  const value = useMemo(
    () => ({ ...state, isSaved, toggleHome, addSearch, updateSearch, removeSearch, addEnquiry, clearAll }),
    [state, isSaved, toggleHome, addSearch, updateSearch, removeSearch, addEnquiry, clearAll],
  )
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore outside StoreProvider')
  return ctx
}
