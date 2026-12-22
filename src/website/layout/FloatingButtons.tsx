import PhoneIcon from '@mui/icons-material/Phone'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { Box, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { whatsappLink } from '../../utils/format'
import { useSettings } from '../hooks'

interface ButtonProps { href: string; label: string; dark?: boolean; delay: number; external?: boolean; children: React.ReactNode }

// Round button that slides open into a pill with text on hover, has a pulsing ring,
// and the icon wiggles every few seconds to catch the eye.
function ContactButton({ href, label, dark, delay, external, children }: ButtonProps) {
  return (
    <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, type: 'spring', stiffness: 200, damping: 18 }} style={{ alignSelf: 'flex-end' }}>
      <Box component="a" href={href} aria-label={label} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        sx={{
          position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1, height: 54, minWidth: 54, pl: 0, pr: 0, borderRadius: 99,
          textDecoration: 'none', overflow: 'visible', cursor: 'pointer',
          bgcolor: dark ? '#0F2854' : '#fff', color: dark ? '#fff' : '#0F2854', border: dark ? '1px solid #0F2854' : '1px solid #D6E5F1',
          boxShadow: '0 12px 30px rgba(15,40,84,.22)', transition: 'transform .3s, box-shadow .3s, padding .3s',
          '&::before': { content: '""', position: 'absolute', inset: 0, borderRadius: 99, border: `2px solid ${dark ? '#0F2854' : '#7FA3C7'}`, animation: 'ping 2.4s cubic-bezier(0,0,.2,1) infinite', pointerEvents: 'none' },
          '@keyframes ping': { '0%': { transform: 'scale(1)', opacity: 0.7 }, '80%,100%': { transform: 'scale(1.55)', opacity: 0 } },
          '& .label': { maxWidth: 0, opacity: 0, whiteSpace: 'nowrap', overflow: 'hidden', transition: 'max-width .4s ease, opacity .3s ease, margin .3s' },
          '&:hover': { transform: 'translateX(-4px) scale(1.04)', pl: 2, boxShadow: '0 18px 40px rgba(15,40,84,.3)' },
          '&:hover .label': { maxWidth: 170, opacity: 1, ml: 0.5 },
          '&:hover .icon': { animation: 'none', transform: 'rotate(-12deg) scale(1.1)' },
        }}>
        <Typography className="label" variant="body2" fontWeight={700}>{label}</Typography>
        <Box className="icon" sx={{
          width: 54, height: 54, display: 'grid', placeItems: 'center', transition: 'transform .3s',
          animation: 'wiggle 4s infinite', animationDelay: `${delay}s`,
          '@keyframes wiggle': { '0%,70%,100%': { transform: 'rotate(0)' }, '74%': { transform: 'rotate(-16deg)' }, '80%': { transform: 'rotate(14deg)' }, '86%': { transform: 'rotate(-10deg)' }, '92%': { transform: 'rotate(6deg)' } },
        }}>
          {children}
        </Box>
      </Box>
    </motion.div>
  )
}

// WhatsApp and Call buttons shown on every page
export default function FloatingButtons() {
  const { data } = useSettings()
  const [showHint, setShowHint] = useState(false)

  // a friendly message pops up after a few seconds, then goes away
  useEffect(() => {
    const open = setTimeout(() => setShowHint(true), 5000)
    const close = setTimeout(() => setShowHint(false), 12000)
    return () => { clearTimeout(open); clearTimeout(close) }
  }, [])

  if (!data) return null
  return (
    <Box sx={{ position: 'fixed', right: 16, bottom: 16, zIndex: 1200, display: 'flex', flexDirection: 'column', gap: 1.6, alignItems: 'flex-end' }}>
      <AnimatePresence>
        {showHint && (
          <motion.div initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.9 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
            <Box onClick={() => setShowHint(false)} sx={{ position: 'relative', px: 2, py: 1.2, borderRadius: 3, bgcolor: '#fff', border: '1px solid #D6E5F1', boxShadow: '0 14px 36px rgba(15,40,84,.16)', cursor: 'pointer', maxWidth: 220,
              '&::after': { content: '""', position: 'absolute', right: 22, bottom: -7, width: 14, height: 14, bgcolor: '#fff', borderRight: '1px solid #D6E5F1', borderBottom: '1px solid #D6E5F1', transform: 'rotate(45deg)' } }}>
              <Typography variant="body2" fontWeight={700}>Feel free to message us</Typography>
              <Typography variant="caption" color="text.secondary">Order now, we reply fast.</Typography>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactButton href={`tel:${data.phone}`} label="Call us" delay={0.8}><PhoneIcon /></ContactButton>
      <ContactButton dark external href={whatsappLink(data.whatsAppNumber, 'Hello CC Laptop, I have a question.')} label="Order on WhatsApp" delay={1}><WhatsAppIcon /></ContactButton>
    </Box>
  )
}
