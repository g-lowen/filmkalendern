import { createHashRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './components/Layout.tsx'
import AboutPage from './pages/AboutPage.tsx'
import CalendarPage from './pages/CalendarPage.tsx'
import FilmPage from './pages/FilmPage.tsx'
import FilmsPage from './pages/FilmsPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import ReviewerPage from './pages/ReviewerPage.tsx'
import ReviewersPage from './pages/ReviewersPage.tsx'

// Hash URLs, because GitHub Pages can't serve the app for arbitrary paths.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <CalendarPage /> },
      { path: '/film/:month', element: <FilmPage /> },
      { path: '/filmer', element: <FilmsPage /> },
      { path: '/recensenter', element: <ReviewersPage /> },
      { path: '/recensenter/:userId', element: <ReviewerPage /> },
      { path: '/om', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
