import ArrowIcon from '@mui/icons-material/ArrowOutward'
import PhoneIcon from '@mui/icons-material/Phone'
import VerifiedIcon from '@mui/icons-material/VerifiedOutlined'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { Box, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { whatsappLink } from '../../utils/format'
import { useSettings } from '../hooks'

// Words that change every few seconds inside a callout
function RotatingText({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(timer)
  }, [words.length, interval])
  return (
    <Box component="span" sx={{ display: 'inline-block', position: 'relative', overflow: 'hidden', verticalAlign: 'bottom', minWidth: 120 }}>
      <AnimatePresence mode="wait">
        <motion.span key={words[index]} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.35 }} style={{ display: 'inline-block' }}>
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </Box>
  )
}

// A callout that pops in, then bobs up and down forever.
function Floating({ children, delay, bob = 8, sx }: { children: ReactNode; delay: number; bob?: number; sx: object }) {
  return (
    <Box sx={{ position: 'absolute', zIndex: 2, ...sx }}>
      <motion.div initial={{ opacity: 0, scale: 0.6, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay, type: 'spring', stiffness: 220, damping: 16 }}>
        <motion.div animate={{ y: [0, -bob, 0] }} transition={{ duration: 3.2 + delay, repeat: Infinity, ease: 'easeInOut' }}>
          {children}
        </motion.div>
      </motion.div>
    </Box>
  )
}

const glass = { bgcolor: 'rgba(255,255,255,.88)', backdropFilter: 'blur(10px)', border: '1px solid #D6E5F1', boxShadow: '0 12px 34px rgba(15,40,84,.1)' }

// Animated messages placed around the 3D laptop: order, call, trust.
export default function HeroCallouts() {
  const { data: settings } = useSettings()
  const number = settings?.whatsAppNumber ?? '923259008989'
  const phone = settings?.phone ?? '+92 325 9008989'

  return (
    <>
      {/* ORDER NOW (top right): black pill with a pulsing glow and changing words */}
      <Floating delay={2.2} sx={{ top: { xs: '2%', md: '6%' }, right: { xs: '2%', md: '0%' } }}>
        <Box component="a" href={whatsappLink(number, 'Hello CC Laptop, I want to order a laptop.')} target="_blank" rel="noreferrer"
          sx={{
            display: 'flex', alignItems: 'center', gap: 1, px: 2.2, py: 1.2, borderRadius: 99, bgcolor: '#0F2854', color: '#fff', textDecoration: 'none', fontWeight: 700,
            animation: 'glow 2.4s infinite', cursor: 'pointer', transition: 'transform .25s',
            '@keyframes glow': { '0%': { boxShadow: '0 0 0 0 rgba(15,40,84,.45)' }, '70%': { boxShadow: '0 0 0 16px rgba(15,40,84,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(15,40,84,0)' } },
            '&:hover': { transform: 'scale(1.08)' }, '&:hover .arrow': { transform: 'translate(3px,-3px)' },
          }}>
          <WhatsAppIcon fontSize="small" />
          <RotatingText words={['Order now', 'Feel free to ask', 'Chat with us']} />
          <ArrowIcon className="arrow" fontSize="small" sx={{ transition: 'transform .25s' }} />
        </Box>
      </Floating>

      {/* CALL (bottom left) */}
      <Floating delay={2.6} bob={10} sx={{ bottom: { xs: '4%', md: '10%' }, left: { xs: '0%', md: '-2%' } }}>
        <Box component="a" href={`tel:${phone}`} sx={{ ...glass, display: 'flex', alignItems: 'center', gap: 1.4, px: 1.6, py: 1.1, borderRadius: 99, textDecoration: 'none', color: 'inherit', transition: 'transform .25s', '&:hover': { transform: 'scale(1.06)' } }}>
          <Box sx={{ width: 38, height: 38, borderRadius: '50%', bgcolor: '#0F2854', color: '#fff', display: 'grid', placeItems: 'center', animation: 'ring 3s infinite', '@keyframes ring': { '0%,60%,100%': { transform: 'rotate(0)' }, '65%': { transform: 'rotate(-18deg)' }, '72%': { transform: 'rotate(16deg)' }, '79%': { transform: 'rotate(-14deg)' }, '86%': { transform: 'rotate(10deg)' } } }}>
            <PhoneIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block" lineHeight={1.2}>Feel free to call</Typography>
            <Typography variant="body2" fontWeight={700} lineHeight={1.3}>{phone}</Typography>
          </Box>
        </Box>
      </Floating>

      {/* TRUST (top left) */}
      <Floating delay={3} bob={6} sx={{ top: { xs: '14%', md: '20%' }, left: { xs: '0%', md: '2%' }, display: { xs: 'none', sm: 'block' } }}>
        <Box sx={{ ...glass, display: 'flex', alignItems: 'center', gap: 1, px: 1.8, py: 1, borderRadius: 99 }}>
          <VerifiedIcon fontSize="small" />
          <Typography variant="body2" fontWeight={700}>100% tested</Typography>
        </Box>
      </Floating>

      {/* WELCOME (bottom right) */}
      <Floating delay={3.4} bob={9} sx={{ bottom: { xs: '2%', md: '16%' }, right: { xs: '0%', md: '2%' }, display: { xs: 'none', sm: 'block' } }}>
        <Box sx={{ ...glass, px: 2, py: 1.1, borderRadius: 4 }}>
          <Typography variant="body2" fontWeight={700}><RotatingText words={['Best price in Lahore', 'Warranty included', 'Visit our shop']} interval={3000} /></Typography>
        </Box>
      </Floating>
    </>
  )
}
