import { useEffect } from 'react'
import { studio } from '../data/studio'

/** Sets a page-specific document title. */
export function useDocumentTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} — ${studio.fullName}` : `${studio.fullName} — ${studio.descriptor}`
  }, [page])
}
