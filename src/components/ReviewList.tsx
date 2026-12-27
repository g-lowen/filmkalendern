import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { reviewFormUrl } from '../data/index.ts'
import { formatDate } from '../formatDate.ts'
import { formatDecimal } from '../formatDecimal.ts'
import { getAverageRating } from '../reviewers.ts'
import type { Review } from '../types.ts'
import ReviewComment from './ReviewComment.tsx'
import Score from './Score.tsx'
import UserAvatar from './UserAvatar.tsx'

function ReviewItem({ review }: { review: Review }) {
  return (
    <Box component="li">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          component={Link}
          to={`/recensenter/${review.userId}`}
          sx={{
            flexGrow: 1,
            minWidth: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            color: 'inherit',
            textDecoration: 'none',
            '&:hover .name': { textDecoration: 'underline' },
          }}
        >
          <UserAvatar userId={review.userId} initials={review.initials} />
          <Box sx={{ minWidth: 0 }}>
            <Typography className="name" sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>
              {review.firstName}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {formatDate(review.createdAt)}
            </Typography>
          </Box>
        </Box>
        <Score value={String(review.rating)} suffix="/10" />
      </Box>
      {review.comment && <ReviewComment text={review.comment} />}
    </Box>
  )
}

/** Our own reviews of one film: the average rating, then each review with the newest first. */
export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <>
        <Typography>Inga recensioner än. Bli först!</Typography>
        <Button href={reviewFormUrl} target="_blank" rel="noopener" sx={{ mt: 1, ml: -1 }}>
          Lämna en recension
        </Button>
      </>
    )
  }

  const newestFirst = reviews.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt))

  return (
    <>
      <Score value={formatDecimal(getAverageRating(reviews))} suffix="/10" size="large" />
      <Typography sx={{ color: 'text.secondary' }}>Snittbetyg</Typography>
      <Divider sx={{ my: 2 }} />
      <Stack
        component="ul"
        spacing={2}
        divider={<Divider component="li" aria-hidden />}
        sx={{ listStyle: 'none', m: 0, p: 0 }}
      >
        {newestFirst.map((review) => (
          <ReviewItem key={review.userId} review={review} />
        ))}
      </Stack>
    </>
  )
}
