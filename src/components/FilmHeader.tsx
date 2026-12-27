import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { getMonthFilmName } from '../months.ts'
import { getPosterUrl } from '../posterUrl.ts'
import type { Film } from '../types.ts'
import PageTitle from './PageTitle.tsx'

function formatRuntime(minutes: number): string {
  return `${Math.floor(minutes / 60)} tim ${minutes % 60} min`
}

export default function FilmHeader({ film }: { film: Film }) {
  const posterUrl = getPosterUrl(film)

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: { xs: 2, sm: 4 } }}>
      {posterUrl && (
        <Box
          component="img"
          src={posterUrl}
          alt=""
          sx={{ width: { xs: 120, sm: 220 }, flexShrink: 0, borderRadius: 1, boxShadow: 8 }}
        />
      )}
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ color: 'primary.main', fontWeight: 500 }}>
          {getMonthFilmName(film.month)}
        </Typography>
        <PageTitle>{film.title}</PageTitle>
        <Typography>{film.director}</Typography>
        <Typography sx={{ color: 'text.secondary' }}>
          {film.releaseYear} · {formatRuntime(film.runtimeMinutes)}
        </Typography>
        <Stack
          component="ul"
          aria-label="Genrer"
          direction="row"
          useFlexGap
          spacing={1}
          sx={{ flexWrap: 'wrap', listStyle: 'none', m: 0, mt: 1.5, p: 0 }}
        >
          {film.genres.map((genre) => (
            <Chip key={genre} component="li" label={genre} size="small" variant="outlined" />
          ))}
        </Stack>
      </Box>
    </Box>
  )
}
