import MenuIcon from '@mui/icons-material/Menu'
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Laptops', to: '/laptops' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Sale', to: '/sale' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const isActive = (to: string) => (to === '/' ? pathname === '/' || pathname === '/home' : pathname.startsWith(to))
  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ bgcolor: scrolled ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.7)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #D6E5F1', boxShadow: scrolled ? '0 8px 30px rgba(15,40,84,.06)' : 'none', transition: 'box-shadow .3s, background-color .3s' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, minHeight: { md: scrolled ? 58 : 70 }, transition: 'min-height .3s' }}>
          <Typography component={Link} to="/" variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: '1.35rem', letterSpacing: '-0.01em', color: 'inherit', textDecoration: 'none', flex: { xs: 1, md: 'none' } }}>
            CC Laptop
          </Typography>
          <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 0.5 }}>
            {links.map((l) => (
              <Button key={l.to} component={NavLink} to={l.to} end={l.to === '/'} color="inherit" variant="text"
                sx={{ position: 'relative', px: 2, '&::after': { display: 'none' }, '&:hover': { transform: 'none', boxShadow: 'none', bgcolor: 'transparent', color: 'text.secondary' } }}>
                {l.label}
                {isActive(l.to) && (
                  <motion.span layoutId="nav-underline" transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    style={{ position: 'absolute', left: 14, right: 14, bottom: 2, height: 2.5, borderRadius: 2, background: '#0F2854' }} />
                )}
              </Button>
            ))}
          </Box>
          <Button component={Link} to="/contact" sx={{ display: { xs: 'none', md: 'inline-flex' } }}>Get in touch</Button>
          <IconButton sx={{ display: { md: 'none' } }} onClick={() => setOpen(true)} aria-label="Menu"><MenuIcon /></IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 240, pt: 4 }}>
          {links.map((l) => (
            <ListItemButton key={l.to} component={Link} to={l.to} onClick={() => setOpen(false)}>
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  )
}
