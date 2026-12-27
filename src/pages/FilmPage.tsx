import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { Link, useParams } from 'react-router'
import FilmHeader from '../components/FilmHeader.tsx'
import FilmRatings from '../components/FilmRatings.tsx'
import ToBeAnnounced from '../components/ToBeAnnounced.tsx'
import { films } from '../data/index.ts'
import { isReleased } from '../releasedMonths.ts'
import NotFoundPage from './NotFoundPage.tsx'

export default function FilmPage() {
  const { month } = useParams()
  const film = films.find((candidate) => String(candidate.month) === month)
  if (!film) return <NotFoundPage />

  return (
    <>
      <Button
        component={Link}
        to={`/?manad=${film.month}`}
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
      >
        Till kalendern
      </Button>
      {isReleased(film.month) ? (
        <>
          <FilmHeader film={film} />
          <FilmRatings film={film} />
        </>
      ) : (
        <Box sx={{ display: 'flex', minHeight: 370 }}>
          <ToBeAnnounced month={film.month} />
        </Box>
      )}
    </>
  )
}
