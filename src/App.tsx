import MovieIcon from '@mui/icons-material/Movie'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

export default function App() {
  return (
    <Container component="main" maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
      <MovieIcon color="primary" sx={{ fontSize: 64 }} />
      <Typography variant="h3" component="h1">
        Filmkalendern
      </Typography>
      <Typography sx={{ color: 'text.secondary' }}>En film i månaden. Kommer snart!</Typography>
    </Container>
  )
}
