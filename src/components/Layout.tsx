import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import InfoIcon from '@mui/icons-material/Info'
import MovieIcon from '@mui/icons-material/Movie'
import PeopleIcon from '@mui/icons-material/People'
import AppBar from '@mui/material/AppBar'
import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Link, type Location, Outlet, ScrollRestoration, useLocation } from 'react-router'
import PreviewMonthPicker from './PreviewMonthPicker.tsx'

const navItems = [
  { label: 'Kalender', to: '/', icon: <CalendarMonthIcon /> },
  { label: 'Filmer', to: '/filmer', icon: <MovieIcon /> },
  { label: 'Recensenter', to: '/recensenter', icon: <PeopleIcon /> },
  { label: 'Om', to: '/om', icon: <InfoIcon /> },
]

/** The nav item a page belongs to. Film pages belong to the page they were opened from. */
function getActiveItem({ pathname, state }: Location): string | null {
  if (pathname.startsWith('/film/')) return state?.backTo ? '/filmer' : '/'
  if (pathname === '/') return '/'
  return navItems.find(({ to }) => to !== '/' && pathname.startsWith(to))?.to ?? null
}

/** Navigation is in the top bar on larger screens and at the bottom on mobile. */
export default function Layout() {
  const active = getActiveItem(useLocation())

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" color="default" elevation={0}>
        <Toolbar>
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <Box
              component="img"
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              alt=""
              // Centers the calendar page, not its rings, on the capital letters.
              sx={{ width: 32, height: 32, transform: 'translateY(-3px)' }}
            />
            <Typography
              component="span"
              sx={{ typography: 'h2', fontSize: '1.75rem', lineHeight: 1 }}
            >
              Filmkalendern
            </Typography>
          </Box>
          {import.meta.env.DEV && <PreviewMonthPicker />}
          <Box
            component="nav"
            aria-label="Huvudmeny"
            sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1, ml: 'auto' }}
          >
            {navItems.map(({ label, to, icon }) => (
              <Button
                key={to}
                component={Link}
                to={to}
                startIcon={icon}
                color={active === to ? 'primary' : 'inherit'}
                aria-current={active === to ? 'page' : undefined}
                // There is only room for the icons on wider screens.
                sx={{ '& .MuiButton-startIcon': { display: { xs: 'none', md: 'inherit' } } }}
              >
                {label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="md" sx={{ flexGrow: 1, py: { xs: 3, sm: 5 } }}>
        <Outlet />
      </Container>

      <Paper
        component="nav"
        aria-label="Huvudmeny"
        square
        elevation={8}
        sx={{
          display: { xs: 'block', sm: 'none' },
          position: 'sticky',
          bottom: 0,
          zIndex: 'appBar',
          pb: 'env(safe-area-inset-bottom)',
        }}
      >
        <BottomNavigation value={active} showLabels sx={{ bgcolor: 'transparent' }}>
          {navItems.map(({ label, to, icon }) => (
            <BottomNavigationAction
              key={to}
              component={Link}
              to={to}
              value={to}
              label={label}
              icon={icon}
              aria-current={active === to ? 'page' : undefined}
            />
          ))}
        </BottomNavigation>
      </Paper>

      <ScrollRestoration />
    </Box>
  )
}
