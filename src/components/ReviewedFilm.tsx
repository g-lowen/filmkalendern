import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Link } from 'react-router'
import { getMonthFilmName } from '../months.ts'
import { getPosterUrl } from '../posterUrl.ts'
import type { Film, Review } from '../types.ts'
import Score from './Score.tsx'

/** One of a reviewer's films. The comment is hidden at first, since it may contain spoilers. */
export default function ReviewedFilm({ film, review }: { film: Film; review: Review }) {
  const [showComment, setShowComment] = useState(false)
  const posterUrl = getPosterUrl(film)

  return (
    <Box component="li">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          component={Link}
          to={`/film/${film.month}`}
          sx={{
            flexGrow: 1,
            minWidth: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            color: 'inherit',
            textDecoration: 'none',
            '&:hover .title': { textDecoration: 'underline' },
          }}
        >
          {posterUrl && (
            <Box
              component="img"
              src={posterUrl}
              alt=""
              sx={{ width: 56, height: 84, objectFit: 'cover', flexShrink: 0, borderRadius: 0.5 }}
            />
          )}
          <Box sx={{ minWidth: 0 }}>
            <Typography className="title" sx={{ fontWeight: 500 }}>
              {film.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {getMonthFilmName(film.month)}
            </Typography>
          </Box>
        </Box>
        <Score value={String(review.rating)} suffix="/10" />
      </Box>
      {review.comment && (
        <>
          <Button
            size="small"
            aria-expanded={showComment}
            onClick={() => setShowComment(!showComment)}
            sx={{ mt: 1, ml: -0.5 }}
          >
            {showComment ? 'Dölj kommentar' : 'Visa kommentar'}
          </Button>
          {showComment && (
            <Typography sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
              {review.comment}
            </Typography>
          )}
        </>
      )}
    </Box>
  )
}
