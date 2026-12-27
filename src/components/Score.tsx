import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

interface Props {
  /** The score itself, e.g. "8" or "8,1". */
  value: string
  /** Shown smaller and dimmed after the score, e.g. "/10". */
  suffix: string
  size?: 'medium' | 'large'
}

export default function Score({ value, suffix, size = 'medium' }: Props) {
  return (
    <Typography
      sx={{ fontSize: size === 'large' ? '2rem' : '1.5rem', lineHeight: 1.2, whiteSpace: 'nowrap' }}
    >
      <Box component="span" sx={{ fontWeight: 700, color: 'common.white' }}>
        {value}
      </Box>
      <Box component="span" sx={{ fontSize: '0.65em', color: 'text.secondary' }}>
        {suffix}
      </Box>
    </Typography>
  )
}
