import NativeSelect from '@mui/material/NativeSelect'
import { useLocation } from 'react-router'
import { calendarYear } from '../calendar.ts'
import { monthNames } from '../months.ts'
import { getPreviewMonth, setPreviewMonth } from '../previewMonth.ts'

/** Development only: shows the app as it looks in another month. */
export default function PreviewMonthPicker() {
  const { pathname } = useLocation()

  const onChange = (month: string) => {
    setPreviewMonth(month)
    // Forget which month was browsed to, so the calendar opens where a visitor would start.
    if (pathname === '/') window.location.hash = '#/'
    window.location.reload()
  }

  return (
    <NativeSelect
      value={getPreviewMonth()}
      onChange={(event) => onChange(event.target.value)}
      inputProps={{ 'aria-label': 'Förhandsvisa månad' }}
      sx={{ ml: { xs: 'auto', sm: 3 }, minWidth: 0, fontSize: '0.875rem' }}
    >
      <option value="">Dagens datum</option>
      <option value={`${calendarYear - 1}-12`}>Före start</option>
      {monthNames.map((name, index) => (
        <option key={name} value={`${calendarYear}-${String(index + 1).padStart(2, '0')}`}>
          {name}
        </option>
      ))}
    </NativeSelect>
  )
}
