import Box from '@mui/material/Box'
import { Fragment } from 'react'
import { useNavigate, useParams } from 'react-router'
import BackLink from '../components/BackLink.tsx'
import FilmHeader from '../components/FilmHeader.tsx'
import FilmRatings from '../components/FilmRatings.tsx'
import MonthButton from '../components/MonthButton.tsx'
import ToBeAnnounced from '../components/ToBeAnnounced.tsx'
import { useMonthArrowKeys } from '../components/useMonthArrowKeys.ts'
import { films } from '../data/index.ts'
import { isReleased } from '../releasedMonths.ts'
import type { Film } from '../types.ts'
import NotFoundPage from './NotFoundPage.tsx'

function FilmDetails({ film }: { film: Film }) {
  const navigate = useNavigate()
  // Replaces the page in the history, so going back leaves the films in one step.
  const goTo = (month: number) => navigate(`/film/${month}`, { replace: true })
  useMonthArrowKeys(film.month, goTo)

  return (
    <>
      <Box
        sx={{
          mb: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          // Lines the back link up with the arrows.
          '& > a': { mb: 0 },
        }}
      >
        <BackLink to={`/?manad=${film.month}`}>Till kalendern</BackLink>
        <Box sx={{ mr: -1, whiteSpace: 'nowrap' }}>
          <MonthButton direction="previous" month={film.month} goTo={goTo} />
          <MonthButton direction="next" month={film.month} goTo={goTo} />
        </Box>
      </Box>
      {isReleased(film.month) ? (
        // The key closes the accordions when the film changes, so no scores are spoiled.
        <Fragment key={film.month}>
          <FilmHeader film={film} />
          <FilmRatings film={film} />
        </Fragment>
      ) : (
        <Box sx={{ display: 'flex', minHeight: 370 }}>
          <ToBeAnnounced month={film.month} />
        </Box>
      )}
    </>
  )
}

export default function FilmPage() {
  const { month } = useParams()
  const film = films.find((candidate) => String(candidate.month) === month)
  return film ? <FilmDetails film={film} /> : <NotFoundPage />
}
