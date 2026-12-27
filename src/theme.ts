import { createTheme } from '@mui/material/styles'
import { svSE } from '@mui/material/locale'

const displayFont = '"Bebas Neue", "Roboto", sans-serif'

/** Dark like a cinema, with a warm gold accent. */
export const theme = createTheme(
  {
    palette: {
      mode: 'dark',
      primary: { main: '#f2b84b' },
      secondary: { main: '#d9534f' },
      background: { default: '#14110f', paper: '#1f1a17' },
      text: { primary: '#f6efe6', secondary: '#bdb0a2' },
    },
    shape: { borderRadius: 12 },
    typography: {
      h1: { fontFamily: displayFont, fontSize: 'clamp(2.5rem, 8vw, 4rem)', lineHeight: 1.05 },
      h2: { fontFamily: displayFont, fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', lineHeight: 1.1 },
      button: { textTransform: 'none' },
    },
  },
  svSE,
)
