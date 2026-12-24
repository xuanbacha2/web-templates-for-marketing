import { useEffect } from 'react'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Vietnam Tech & AI Summit 2026` : 'Vietnam Tech & AI Summit 2026 · 17–18/12, GEM Center TP.HCM'
  }, [title])
}
