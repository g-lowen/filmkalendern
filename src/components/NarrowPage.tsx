import Box from '@mui/material/Box'
import type { ReactNode } from 'react'

/** Centered column for text and lists, narrow enough to read comfortably on large screens. */
export default function NarrowPage({ children }: { children: ReactNode }) {
  return <Box sx={{ maxWidth: '65ch', mx: 'auto' }}>{children}</Box>
}
