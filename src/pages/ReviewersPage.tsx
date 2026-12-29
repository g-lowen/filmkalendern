import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import NarrowPage from '../components/NarrowPage.tsx'
import PageTitle from '../components/PageTitle.tsx'
import Score from '../components/Score.tsx'
import UserAvatar from '../components/UserAvatar.tsx'
import { formatDecimal } from '../formatDecimal.ts'
import { getVisibleReviewers } from '../visibleReviewers.ts'

export default function ReviewersPage() {
  const reviewers = getVisibleReviewers()

  return (
    <NarrowPage>
      <PageTitle>Recensenter</PageTitle>
      {reviewers.length === 0 ? (
        <Typography>Ingen har recenserat någon film än.</Typography>
      ) : (
        <Paper sx={{ overflow: 'hidden' }}>
          <List disablePadding>
            {reviewers.map(({ userId, firstName, initials, reviews, averageRating }, index) => (
              <ListItem key={userId} disablePadding divider={index < reviewers.length - 1}>
                <ListItemButton
                  component={Link}
                  to={`/recensenter/${userId}`}
                  sx={{ gap: 1.5, py: 1.5 }}
                >
                  <UserAvatar userId={userId} initials={initials} />
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>
                      {firstName}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {reviews.length} {reviews.length === 1 ? 'film' : 'filmer'}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Score value={formatDecimal(averageRating)} suffix="/10" />
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Snittbetyg
                    </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </NarrowPage>
  )
}
