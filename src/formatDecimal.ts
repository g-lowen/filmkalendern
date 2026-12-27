/** Formats a score with one decimal in Swedish, e.g. "8,0". */
export function formatDecimal(value: number): string {
  return value.toLocaleString('sv-SE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}
