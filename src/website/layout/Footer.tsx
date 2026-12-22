import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import { Box, Container, IconButton, Link as MuiLink, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import WaveDivider from '../components/WaveDivider'
import { useSettings, useShops } from '../hooks'

const linkSx = { color: 'rgba(255,255,255,.7)', textDecoration: 'none', display: 'block', mb: 1, '&:hover': { color: '#fff' } }

export default function Footer() {
  const { data: settings } = useSettings()
  const { data: shops } = useShops()
  const social = [
    { url: settings?.facebookUrl, icon: <FacebookIcon />, label: 'Facebook' },
    { url: settings?.instagramUrl, icon: <InstagramIcon />, label: 'Instagram' },
    { url: settings?.tikTokUrl, icon: <MusicNoteIcon />, label: 'TikTok' },
  ].filter((s) => s.url)

  return (
    <>
    <WaveDivider bg="#fff" color="#0F2854" variant="deep" />
    <Box sx={{ background: 'linear-gradient(180deg,#0F2854,#0A1D40)', color: '#fff', pt: 6, pb: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr 1.6fr' } }}>
          <Box>
            <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 800 }}>CC Laptop</Typography>
            <Typography sx={{ mt: 1.5, color: 'rgba(255,255,255,.7)', maxWidth: 340 }}>
              New and used laptops, parts and accessories in Lahore. Every laptop is tested before sale.
            </Typography>
            <Box sx={{ mt: 2 }}>
              {social.map((s) => (
                <IconButton key={s.label} component="a" href={s.url!} target="_blank" rel="noreferrer" aria-label={s.label} sx={{ color: '#fff', border: '1px solid rgba(255,255,255,.25)', mr: 1 }}>{s.icon}</IconButton>
              ))}
            </Box>
          </Box>
          <Box>
            <Typography fontWeight={700} sx={{ mb: 2, color: '#BDE8F5' }}>Explore</Typography>
            {[['Laptops', '/laptops'], ['Accessories', '/accessories'], ['Sale', '/sale'], ['About us', '/about'], ['Contact', '/contact']].map(([label, to]) => (
              <MuiLink key={to} component={Link} to={to} sx={linkSx}>{label}</MuiLink>
            ))}
          </Box>
          <Box>
            <Typography fontWeight={700} sx={{ mb: 2, color: '#BDE8F5' }}>Visit us</Typography>
            {shops?.map((shop) => (
              <Typography key={shop.id} variant="body2" sx={{ color: 'rgba(255,255,255,.7)', mb: 1.5 }}>
                <b style={{ color: '#fff' }}>{shop.name}</b><br />{shop.address}
              </Typography>
            ))}
            {settings && <Typography variant="body2" sx={{ color: 'rgba(255,255,255,.7)' }}>Call / WhatsApp: <MuiLink href={`tel:${settings.phone}`} sx={{ color: '#fff' }}>{settings.phone}</MuiLink></Typography>}
          </Box>
        </Box>
        <Typography variant="caption" sx={{ display: 'block', mt: 6, pt: 3, borderTop: '1px solid rgba(255,255,255,.15)', color: 'rgba(255,255,255,.5)' }}>
          © {new Date().getFullYear()} CC Laptop. All rights reserved.
        </Typography>
      </Container>
    </Box>
    </>
  )
}
