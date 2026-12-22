import { Box, Container, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Props {
  title?: string
  eyebrow?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  grey?: boolean
  center?: boolean
}

// Page section with a small label, a serif title and an animated gold-free silver line.
export default function Section({ title, eyebrow, subtitle, action, children, grey, center }: Props) {
  return (
    <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: grey ? '#F2F8FC' : '#fff' }}>
      <Container maxWidth="lg">
        {title && (
          <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: center ? 'center' : 'space-between', gap: 2, mb: { xs: 4, md: 6 }, flexWrap: 'wrap', textAlign: center ? 'center' : 'left' }}>
            <Box>
              {eyebrow && (
                <Reveal>
                  <Typography variant="overline" sx={{ letterSpacing: '0.22em', color: '#4988C4', fontWeight: 700 }}>{eyebrow}</Typography>
                </Reveal>
              )}
              <Reveal delay={0.05}>
                <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.9rem' } }}>{title}</Typography>
              </Reveal>
              <motion.div initial={{ width: 0 }} whileInView={{ width: 72 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
                style={{ height: 3, borderRadius: 3, background: 'linear-gradient(90deg,#0F2854,#4988C4,#BDE8F5)', margin: center ? '14px auto 0' : '14px 0 0' }} />
              {subtitle && <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 560 }}>{subtitle}</Typography>}
            </Box>
            {action}
          </Box>
        )}
        {children}
      </Container>
    </Box>
  )
}
