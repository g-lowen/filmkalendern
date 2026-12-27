import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Score from './Score.tsx'

interface Props {
  score: string
  /** Follows the score, e.g. "/10". */
  suffix: string
  description: string
  url: string
  linkText: string
}

/** A score from another site, with a link to read more there. */
export default function ExternalRating({ score, suffix, description, url, linkText }: Props) {
  return (
    <>
      <Score value={score} suffix={suffix} size="large" />
      <Typography sx={{ color: 'text.secondary' }}>{description}</Typography>
      <Button
        href={url}
        target="_blank"
        rel="noopener"
        endIcon={<OpenInNewIcon />}
        sx={{ mt: 1, ml: -1 }}
      >
        {linkText}
      </Button>
    </>
  )
}
