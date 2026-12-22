import { Box } from '@mui/material'
import { motion } from 'framer-motion'

// Soft blurred silver circles that drift slowly in the background.
export default function FloatingOrbs({ dark }: { dark?: boolean }) {
  const orbs = [
    { size: 380, top: '-12%', left: '-6%', dur: 14, dx: 40, dy: 30 },
    { size: 300, top: '35%', left: '58%', dur: 18, dx: -50, dy: 40 },
    { size: 220, top: '70%', left: '12%', dur: 16, dx: 30, dy: -40 },
  ]
  return (
    <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }} aria-hidden>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ x: [0, orb.dx, 0], y: [0, orb.dy, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: orb.top, left: orb.left, width: orb.size, height: orb.size, borderRadius: '50%',
            background: dark
              ? 'radial-gradient(circle, rgba(73,136,196,.35), transparent 70%)'
              : 'radial-gradient(circle at 30% 30%, rgba(189,232,245,.9), rgba(189,232,245,.25) 60%, transparent 72%)',
            filter: 'blur(10px)',
          }}
        />
      ))}
    </Box>
  )
}
