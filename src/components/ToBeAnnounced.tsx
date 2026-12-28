import LockIcon from '@mui/icons-material/Lock'
import Typography from '@mui/material/Typography'
import { films } from '../data/index.ts'
import { monthNames } from '../months.ts'
import { getPosterUrl } from '../posterUrl.ts'
import MonthCard from './MonthCard.tsx'

/** Shown instead of the film until its month has started. The blurred poster is a tease. */
export default function ToBeAnnounced({ month }: { month: number }) {
  const film = films.find((candidate) => candidate.month === month)

  return (
    <MonthCard locked backgroundImage={film && getPosterUrl(film)}>
      <LockIcon sx={{ fontSize: 40 }} />
      <Typography variant="h2">Hemlig film</Typography>
      <Typography>Visas 1 {monthNames[month - 1]}</Typography>
    </MonthCard>
  )
}
