import { useEffect } from 'react'

/** Sets the text shown in the browser tab. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} – Filmkalendern`
  }, [title])
}
