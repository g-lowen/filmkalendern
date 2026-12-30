import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import type { Film } from '../types.ts'

/** Explains what PlayPilot is, since many visitors haven't heard of it, and links to the film there. */
export default function WhereToWatch({ film }: { film: Film }) {
  return (
    <>
      <Typography>
        PlayPilot visar vilka tjänster som har filmen, så att du kan streama, hyra eller köpa den.
      </Typography>
      <Button
        href={`https://www.playpilot.com/${film.playPilotId}/`}
        target="_blank"
        rel="noopener"
        endIcon={<OpenInNewIcon />}
        sx={{ mt: 1, ml: -1 }}
      >
        Hitta filmen på PlayPilot
      </Button>
    </>
  )
}
