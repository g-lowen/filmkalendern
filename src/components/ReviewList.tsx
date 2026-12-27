import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { reviewFormUrl } from '../data/index.ts'
import { formatDecimal } from '../formatDecimal.ts'
import type { Review } from '../types.ts'
import ReviewComment from './ReviewComment.tsx'
import Score from './Score.tsx'
import UserAvatar from './UserAvatar.tsx'

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long' })
}

function ReviewItem({ review }: { review: Review }) {
  return (
    <Box component="li">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <UserAvatar initials={review.initials} />
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>
            {review.firstName}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {formatDate(review.createdAt)}
          </Typography>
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

  const average = reviews.reduce((sum, { rating }) => sum + rating, 0) / reviews.length
  const newestFirst = reviews.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt))

  return (
    <>
      <Score value={formatDecimal(average)} suffix="/10" size="large" />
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
