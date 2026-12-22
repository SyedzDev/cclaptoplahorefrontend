import { Box } from '@mui/material'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AnnouncementBar from './AnnouncementBar'
import FloatingButtons from './FloatingButtons'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollProgress from '../components/ScrollProgress'

// Wraps every public page: announcement bar, navbar, footer, floating buttons.
export default function PublicLayout() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        {/* fade in on every page change */}
        <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Outlet />
        </motion.div>
      </Box>
      <Footer />
      <FloatingButtons />
    </Box>
  )
}
