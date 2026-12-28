import { useEffect } from 'react'

/** Lets the left and right arrow keys go to the previous and next month. */
export function useMonthArrowKeys(month: number, goTo: (month: number) => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Leave browser shortcuts alone, such as Alt + left arrow for going back.
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft' && month > 1) goTo(month - 1)
      if (event.key === 'ArrowRight' && month < 12) goTo(month + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })
}
