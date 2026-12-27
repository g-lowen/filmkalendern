import Box from '@mui/material/Box'
import { useParams } from 'react-router'
import BackLink from '../components/BackLink.tsx'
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
      <BackLink to={`/?manad=${film.month}`}>Till kalendern</BackLink>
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
