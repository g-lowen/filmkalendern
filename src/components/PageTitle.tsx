import Typography from '@mui/material/Typography'
import { usePageTitle } from './usePageTitle.ts'

/** The page's main heading, also shown in the browser tab. */
export default function PageTitle({ children }: { children: string }) {
  usePageTitle(children)

  return (
    <Typography variant="h1" gutterBottom>
      {children}
    </Typography>
  )
}
