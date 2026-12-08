import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import HomePage from './pages/HomePage'

const AboutPage = lazy(() => import('./pages/AboutPage'))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'))
const StoriesPage = lazy(() => import('./pages/StoriesPage'))
const StoryDetailPage = lazy(() => import('./pages/StoryDetailPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="grid min-h-[100svh] place-items-center bg-ink" role="status" aria-label="Loading page">
      <span className="font-serif text-3xl italic text-champagne/70 motion-safe:animate-pulse">Aurelle</span>
    </div>
  )
}

const page = (el: ReactNode) => <Suspense fallback={<PageLoader />}>{el}</Suspense>

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: page(<AboutPage />) },
      { path: 'portfolio', element: page(<PortfolioPage />) },
      { path: 'stories', element: page(<StoriesPage />) },
      { path: 'stories/:slug', element: page(<StoryDetailPage />) },
      { path: 'services', element: page(<ServicesPage />) },
      { path: 'contact', element: page(<ContactPage />) },
      { path: '*', element: page(<NotFoundPage />) },
    ],
  },
])

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  )
}
