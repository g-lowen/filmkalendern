import LockIcon from '@mui/icons-material/Lock'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { reviews } from '../data/index.ts'
import { formatDecimal } from '../formatDecimal.ts'
import { monthNames } from '../months.ts'
import { getPosterUrl } from '../posterUrl.ts'
import { getAverageRating } from '../reviewers.ts'
import type { Film } from '../types.ts'
import Poster from './Poster.tsx'

interface Props {
  film: Film
  showRating: boolean
  /** Where the film page's back link leads. */
  backTo: string
}

/** A film's poster as a link, with the average rating on top if wanted. */
export function FilmTile({ film, showRating, backTo }: Props) {
  const posterUrl = getPosterUrl(film)
  const filmReviews = reviews.filter(({ month }) => month === film.month)
  const rating =
    filmReviews.length > 0 ? `${formatDecimal(getAverageRating(filmReviews))}/10` : 'Inga betyg'

  return (
    <Box
      component={Link}
      to={`/film/${film.month}`}
      state={{ backTo }}
      aria-label={showRating ? `${film.title}, ${rating}` : film.title}
      sx={{
        position: 'relative',
        display: 'block',
        borderRadius: 1,
        transition: 'transform 0.15s',
        '&:hover': { transform: 'scale(1.03)' },
      }}
    >
      {posterUrl && <Poster url={posterUrl} sx={{ width: '100%' }} />}
      {showRating && (
        <Typography
          sx={{
            position: 'absolute',
            inset: 'auto 0 0',
            py: 0.75,
            textAlign: 'center',
            fontWeight: filmReviews.length > 0 ? 700 : 400,
            fontSize: { xs: '0.875rem', sm: '1.125rem' },
            color: 'text.primary',
            bgcolor: 'rgba(20, 17, 15, 0.85)',
            borderRadius: '0 0 12px 12px',
          }}
        >
          {rating}
        </Typography>
      )}
    </Box>
  )
}

/** Stands in for a film that isn't revealed yet: its poster, blurred beyond recognition. */
export function HiddenFilmTile({ film }: { film: Film }) {
  const posterUrl = getPosterUrl(film)

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        aspectRatio: '2 / 3',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 1,
        bgcolor: 'background.paper',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          filter: 'blur(24px)',
          transform: 'scale(1.4)',
          background: posterUrl && `url("${posterUrl}") center / cover`,
        }}
      />
      <LockIcon titleAccess="Hemlig film" sx={{ position: 'relative' }} />
      <Typography variant="body2" sx={{ position: 'relative' }}>
        1 {monthNames[film.month - 1]}
      </Typography>
    </Box>
  )
}
