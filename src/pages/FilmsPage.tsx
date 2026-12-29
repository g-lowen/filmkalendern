import Box from '@mui/material/Box'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import { useSearchParams } from 'react-router'
import { FilmTile, HiddenFilmTile } from '../components/FilmTile.tsx'
import PageTitle from '../components/PageTitle.tsx'
import { films } from '../data/index.ts'
import { isReleased } from '../releasedMonths.ts'

/** All posters. The ratings are hidden at first, so nobody sees them by accident. */
export default function FilmsPage() {
  // Kept in the URL, so going back from a film doesn't hide the ratings again.
  const [searchParams, setSearchParams] = useSearchParams()
  const showRatings = searchParams.has('betyg')

  return (
    <>
      <PageTitle>Filmer</PageTitle>
      <FormControlLabel
        control={
          <Switch
            checked={showRatings}
            onChange={(_, checked) =>
              setSearchParams(checked ? { betyg: 'visa' } : {}, {
                replace: true,
                preventScrollReset: true,
              })
            }
          />
        }
        label="Visa snittbetyg"
        sx={{ mb: 2 }}
      />
      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(4, 1fr)' },
          gap: { xs: 1.5, sm: 2.5 },
        }}
      >
        {films.map((film) => (
          <li key={film.month}>
            {isReleased(film.month) ? (
              <FilmTile
                film={film}
                showRating={showRatings}
                backTo={showRatings ? '/filmer?betyg=visa' : '/filmer'}
              />
            ) : (
              <HiddenFilmTile film={film} />
            )}
          </li>
        ))}
      </Box>
    </>
  )
}
