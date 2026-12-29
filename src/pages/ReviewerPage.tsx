import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useParams } from 'react-router'
import BackLink from '../components/BackLink.tsx'
import NarrowPage from '../components/NarrowPage.tsx'
import ReviewedFilm from '../components/ReviewedFilm.tsx'
import Score from '../components/Score.tsx'
import UserAvatar from '../components/UserAvatar.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import { films } from '../data/index.ts'
import { formatDecimal } from '../formatDecimal.ts'
import type { Reviewer } from '../reviewers.ts'
import { getVisibleReviewers } from '../visibleReviewers.ts'
import NotFoundPage from './NotFoundPage.tsx'

function ReviewerDetails({ reviewer }: { reviewer: Reviewer }) {
  const { userId, firstName, initials, reviews, averageRating } = reviewer
  const newestFirst = reviews.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt))
  usePageTitle(firstName)

  return (
    <NarrowPage>
      <BackLink to="/recensenter">Alla recensenter</BackLink>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <UserAvatar userId={userId} initials={initials} size={72} />
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="h1" sx={{ overflowWrap: 'anywhere' }}>
            {firstName}
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            {reviews.length} {reviews.length === 1 ? 'film' : 'filmer'}
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'right' }}>
          <Score value={formatDecimal(averageRating)} suffix="/10" size="large" />
          <Typography sx={{ color: 'text.secondary' }}>Snittbetyg</Typography>
        </Box>
      </Box>
      <Paper sx={{ p: 2 }}>
        <Stack
          component="ul"
          spacing={2}
          divider={<Divider component="li" aria-hidden />}
          sx={{ listStyle: 'none', m: 0, p: 0 }}
        >
          {newestFirst.map((review) => {
            const film = films.find(({ month }) => month === review.month)
            return film && <ReviewedFilm key={review.month} film={film} review={review} />
          })}
        </Stack>
      </Paper>
    </NarrowPage>
  )
}

export default function ReviewerPage() {
  const { userId } = useParams()
  const reviewer = getVisibleReviewers().find((candidate) => candidate.userId === userId)
  return reviewer ? <ReviewerDetails reviewer={reviewer} /> : <NotFoundPage />
}
