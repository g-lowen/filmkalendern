import LockIcon from '@mui/icons-material/Lock'
import Typography from '@mui/material/Typography'
import { monthNames } from '../months.ts'
import MonthCard from './MonthCard.tsx'

/** Shown instead of the film until its month has started. */
export default function ToBeAnnounced({ month }: { month: number }) {
  return (
    <MonthCard locked>
      <LockIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
      <Typography variant="h2">Hemlig film</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Visas 1 {monthNames[month - 1]}</Typography>
    </MonthCard>
  )
}
