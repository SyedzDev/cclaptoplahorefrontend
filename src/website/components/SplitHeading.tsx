import { Box, type TypographyProps, Typography } from '@mui/material'
import { motion } from 'framer-motion'

interface Props extends TypographyProps {
  lines: string[]
  /** words (lowercase, no punctuation) to show in italic with a silver gradient */
  accent?: string[]
}

// Headline whose lines rise up one after another.
export default function SplitHeading({ lines, accent = [], ...rest }: Props) {
  return (
    <Typography variant="h1" {...rest}>
      {lines.map((line, i) => (
        <Box key={i} component="span" sx={{ display: 'block', overflow: 'hidden', pb: '0.08em' }}>
          <motion.span
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'block' }}
          >
            {line.split(' ').map((word, w) => {
              const isAccent = accent.includes(word.toLowerCase().replace(/[^a-z]/g, ''))
              return (
                <Box key={w} component="span" sx={isAccent ? {
                  fontStyle: 'italic',
                  background: 'linear-gradient(120deg, #0F2854 0%, #4988C4 50%, #0F2854 100%)',
                  backgroundSize: '200% auto', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                  animation: 'shimmer 6s linear infinite', '@keyframes shimmer': { to: { backgroundPosition: '200% center' } },
                } : undefined}>{word}{' '}</Box>
              )
            })}
          </motion.span>
        </Box>
      ))}
    </Typography>
  )
}
