import Box from '@mui/material/Box'
import type { ReactNode } from 'react'

interface Props {
  /** For months that aren't revealed yet. Blurs the background image beyond recognition. */
  locked?: boolean
  /** Shown blurred behind the content. */
  backgroundImage?: string
  children: ReactNode
}

/** Shared frame for all months. Grows to fill its flex parent. */
export default function MonthCard({ locked = false, backgroundImage, children }: Props) {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        flexGrow: 1,
        minHeight: { xs: 370, sm: 0 },
        p: { xs: 2, sm: 3 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        borderRadius: 1,
        border: 1,
        borderStyle: locked ? 'dashed' : 'solid',
        borderColor: locked ? 'divider' : 'primary.main',
        bgcolor: 'background.paper',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: locked ? 0.15 : 0.3,
          filter: locked ? 'blur(24px)' : 'none',
          background: (theme) =>
            locked
              ? `radial-gradient(circle at 30% 35%, ${theme.palette.primary.main} 0 18%, transparent 19%),
                 radial-gradient(circle at 70% 60%, ${theme.palette.secondary.main} 0 24%, transparent 25%)`
              : `radial-gradient(ellipse at 50% 0%, ${theme.palette.primary.main}, transparent 70%)`,
        }}
      />
      {backgroundImage && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: locked ? 0.5 : 0.35,
            filter: locked ? 'blur(40px)' : 'blur(24px)',
            // Hides the faded edges that the blur creates.
            transform: locked ? 'scale(1.4)' : 'scale(1.2)',
            background: `url("${backgroundImage}") center / cover`,
          }}
        />
      )}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          flexGrow: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
