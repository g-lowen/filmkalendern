import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import RateReviewIcon from '@mui/icons-material/RateReview'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
import MonthCard from '../components/MonthCard.tsx'
import ToBeAnnounced from '../components/ToBeAnnounced.tsx'
import { usePageTitle } from '../components/usePageTitle.ts'
import { films, reviewFormUrl } from '../data/index.ts'
import { monthNames } from '../months.ts'
import { getPosterUrl } from '../posterUrl.ts'
import { getStartMonth, isReleased } from '../releasedMonths.ts'
import type { Film } from '../types.ts'

/** Spoiler free: only the poster, title and year, nothing about what people thought of it. */
function FilmOfTheMonth({ film }: { film: Film }) {
  const posterUrl = getPosterUrl(film)

  return (
    <MonthCard backgroundImage={posterUrl}>
      {posterUrl && (
        <Box
          component="img"
          // A new element per film, so the previous poster never lingers while loading.
          key={posterUrl}
          src={posterUrl}
          alt=""
          sx={{
            // Grows on tall phones, and shrinks when a larger screen is too low.
            flex: { xs: '1 0 240px', sm: '0 1 340px' },
            minHeight: 0,
            maxHeight: { xs: 420, sm: 'none' },
            maxWidth: '100%',
            mb: 2,
            borderRadius: 1,
            boxShadow: 8,
          }}
        />
      )}
      <Typography variant="h2">{film.title}</Typography>
      <Typography>{film.releaseYear}</Typography>
    </MonthCard>
  )
}

export default function CalendarPage() {
  // The month is kept in the URL, so going back from a film returns to the same month.
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedMonth = Number(searchParams.get('manad'))
  const month = films.some((film) => film.month === requestedMonth)
    ? requestedMonth
    : getStartMonth()
  const film = isReleased(month) ? films.find((candidate) => candidate.month === month) : undefined
  const monthName = monthNames[month - 1]

  usePageTitle(monthName[0].toUpperCase() + monthName.slice(1))

  const goTo = (target: number) => {
    if (target < 1 || target > 12) return
    setSearchParams({ manad: String(target) }, { replace: true, preventScrollReset: true })
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Leave browser shortcuts alone, such as Alt + left arrow for going back.
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft') goTo(month - 1)
      if (event.key === 'ArrowRight') goTo(month + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 560,
        mx: 'auto',
        display: 'flex',
        flexDirection: 'column',
        // On larger screens everything fits without scrolling, unless the window is very low.
        // On mobile the page fills tall screens, but scrolls on small ones instead of shrinking.
        // Subtracts the top bar, the bottom bar on mobile, and the padding in Layout.
        height: { sm: 'calc(100dvh - 64px - 80px)' },
        minHeight: {
          xs: 'min(760px, 100dvh - 56px - 56px - 48px - env(safe-area-inset-bottom))',
          sm: 440,
        },
        maxHeight: { sm: 620 },
      }}
    >
      <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton
          size="large"
          aria-label="Föregående månad"
          disabled={month === 1}
          onClick={() => goTo(month - 1)}
        >
          <ChevronLeftIcon fontSize="large" />
        </IconButton>
        <Typography variant="h1" aria-live="polite">
          {monthName}
        </Typography>
        <IconButton
          size="large"
          aria-label="Nästa månad"
          disabled={month === 12}
          onClick={() => goTo(month + 1)}
        >
          <ChevronRightIcon fontSize="large" />
        </IconButton>
      </Box>

      {film ? <FilmOfTheMonth film={film} /> : <ToBeAnnounced month={month} />}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{ mt: 2, justifyContent: 'center' }}
      >
        <Button
          variant="contained"
          size="large"
          disabled={!film}
          startIcon={<RateReviewIcon />}
          href={reviewFormUrl}
          target="_blank"
          rel="noopener"
        >
          Lämna en recension
        </Button>
        <Button
          variant="outlined"
          size="large"
          disabled={!film}
          component={Link}
          to={`/film/${month}`}
        >
          Visa recensioner
        </Button>
      </Stack>
    </Box>
  )
}
