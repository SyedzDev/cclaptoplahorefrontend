import { motion, useScroll, useSpring } from 'framer-motion'

// Thin black bar at the very top that fills as you scroll down the page.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0 50%', position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 1400,
        background: 'linear-gradient(90deg, #0F2854, #4988C4, #0F2854)' }}
    />
  )
}
