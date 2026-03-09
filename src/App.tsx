import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { PrimaryNavigation as Navbar } from './domains/navigation/PrimaryNavigation'
import { Home } from './pages/Home'
import { Movies } from './pages/Movies'
import { TVSeries } from './pages/TVSeries'
import { Kids } from './pages/Kids'
import { MediaDetailsPage as MediaDetails } from './domains/media/pages/MediaDetailsPage'
import { logger } from './utils/logger'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    logger.info('App component rendered')
  }, [])

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tv" element={<TVSeries />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/:type/:id" element={<MediaDetails />} />
      </Routes>
      <Analytics />
    </Router>
  )
}

export default App
