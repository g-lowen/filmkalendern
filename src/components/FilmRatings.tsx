import Box from '@mui/material/Box'
import { reviews } from '../data/index.ts'
import { formatDecimal } from '../formatDecimal.ts'
import type { Film } from '../types.ts'
import ExternalRating from './ExternalRating.tsx'
import RatingAccordion from './RatingAccordion.tsx'
import ReviewList from './ReviewList.tsx'

/** What our own reviewers and other sites think of a film, one accordion per source. */
export default function FilmRatings({ film }: { film: Film }) {
  const filmReviews = reviews.filter(({ month }) => month === film.month)

  return (
    <Box sx={{ mt: 4 }}>
      <RatingAccordion heading={`Våra recensioner (${filmReviews.length})`}>
        <ReviewList reviews={filmReviews} />
      </RatingAccordion>
      <RatingAccordion heading="IMDb">
        <ExternalRating
          score={formatDecimal(film.imdbRating)}
          suffix="/10"
          description={`${film.imdbVotes.toLocaleString('sv-SE')} röster`}
          url={`https://www.imdb.com/title/${film.imdbId}/`}
          linkText="Läs mer på IMDb"
        />
      </RatingAccordion>
      {film.rottenTomatoes && (
        <RatingAccordion heading="Rotten Tomatoes">
          <ExternalRating
            score={String(film.rottenTomatoes.score)}
            suffix=" %"
            description={`Andel positiva av ${film.rottenTomatoes.reviewCount} kritikerrecensioner`}
            url={`https://www.rottentomatoes.com/${film.rottenTomatoes.id}`}
            linkText="Läs mer på Rotten Tomatoes"
          />
        </RatingAccordion>
      )}
    </Box>
  )
}
