import { Box, Typography } from '@mui/material'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface Props {
  src: string
  title: string
  subtitle: string
}

// A real laptop photo with the same life as the 3D scene:
// it floats in, bobs, swings side to side every few seconds and follows the mouse.
export default function HeroPhoto({ src, title, subtitle }: Props) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })

  return (
    <Box
      onMouseMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - box.left) / box.width - 0.5)
        my.set((e.clientY - box.top) / box.height - 0.5)
      }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
      sx={{ position: 'relative', width: '100%', height: '100%', display: 'grid', placeItems: 'center', perspective: 1100 }}
    >
      {/* soft ground shadow that breathes with the floating photo */}
      <motion.div
        animate={{ scaleX: [1, 0.86, 1], opacity: [0.35, 0.22, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', bottom: '14%', width: '62%', height: 26, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(15,40,84,.55), transparent 70%)', filter: 'blur(8px)' }}
      />

      {/* entrance */}
      <motion.div initial={{ opacity: 0, scale: 0.7, y: 40, rotateY: -50 }} animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '88%', height: '80%', display: 'grid', placeItems: 'center' }}>
        {/* bobbing + a bigger swing every ~12 seconds */}
        <motion.div
          animate={{ y: [0, -14, 0], rotateY: [0, 0, 0, 24, -24, 0, 0] }}
          transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, rotateY: { duration: 12, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 0.55, 0.65, 0.78, 0.9, 1] } }}
          style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}
        >
          <motion.img
            src={src}
            alt={title}
            draggable={false}
            style={{ rotateX, rotateY, maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', mixBlendMode: 'multiply', filter: 'drop-shadow(0 28px 34px rgba(15,40,84,.28))' }}
          />
        </motion.div>
      </motion.div>

      {/* same wording that was shown on the laptop screen */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}
        style={{ position: 'absolute', bottom: '3%', left: '50%', translate: '-50% 0' }}>
        <Box sx={{ textAlign: 'center', px: 3, py: 1.2, borderRadius: 99, bgcolor: 'rgba(255,255,255,.9)', backdropFilter: 'blur(10px)', border: '1px solid #D6E5F1', boxShadow: '0 10px 28px rgba(15,40,84,.12)', whiteSpace: 'nowrap' }}>
          <Typography sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, lineHeight: 1.1 }}>{title}</Typography>
          <Typography variant="caption" color="text.secondary">{subtitle}</Typography>
        </Box>
      </motion.div>
    </Box>
  )
}
