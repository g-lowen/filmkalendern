import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Button from '@mui/material/Button'
import { Link } from 'react-router'

export default function BackLink({ to, children }: { to: string; children: string }) {
  return (
    <Button component={Link} to={to} startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
      {children}
    </Button>
  )
}
