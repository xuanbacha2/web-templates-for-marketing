import { useEffect } from 'react'

import { SITE } from '../content'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE.name} — Concept Demo` : `${SITE.name} — Concept Demo`
  }, [title])
}
