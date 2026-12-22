import { Box, Typography } from '@mui/material'
import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Counts up from 0 when it becomes visible
export default function AnimatedCounter({ to, suffix = '', label, light }: { to: number; suffix?: string; label: string; light?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return (
    <Box ref={ref} sx={{ textAlign: 'center' }}>
      <Typography variant="h2" sx={{ fontSize: { xs: '2.6rem', md: '3.6rem' }, color: light ? '#fff' : 'inherit' }}>{value.toLocaleString('en-US')}{suffix}</Typography>
      <Typography sx={{ color: light ? '#BDE8F5' : 'text.secondary' }}>{label}</Typography>
    </Box>
  )
}
