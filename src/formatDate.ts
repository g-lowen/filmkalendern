/** Formats a date as day and month in Swedish, e.g. "4 januari". */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long' })
}
