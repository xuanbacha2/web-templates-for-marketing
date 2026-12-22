import { useEffect } from 'react'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Assembly 27` : 'Assembly 27 · 17–18 June 2027, New York'
  }, [title])
}
