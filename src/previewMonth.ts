const storageKey = 'preview-month'

/** The month chosen in PreviewMonthPicker, e.g. "2027-03", or an empty string for the real date. */
export function getPreviewMonth(): string {
  return localStorage.getItem(storageKey) ?? ''
}

export function setPreviewMonth(month: string) {
  if (month) localStorage.setItem(storageKey, month)
  else localStorage.removeItem(storageKey)
}
