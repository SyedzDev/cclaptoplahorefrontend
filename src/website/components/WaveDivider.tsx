import { Box } from '@mui/material'

interface Props {
  /** colour of the wave (the colour of the NEXT section) */
  color: string
  /** colour of the section above (behind the wave) */
  bg?: string
  flip?: boolean
  variant?: 'soft' | 'deep'
}

// A curved edge between two sections.
export default function WaveDivider({ color, bg = '#fff', flip, variant = 'soft' }: Props) {
  const path = variant === 'soft'
    ? 'M0,64 C240,10 480,10 720,40 C960,70 1200,70 1440,22 L1440,100 L0,100 Z'
    : 'M0,30 C300,110 560,0 860,40 C1120,76 1300,70 1440,20 L1440,100 L0,100 Z'
  return (
    <Box sx={{ position: 'relative', zIndex: 1, bgcolor: bg, lineHeight: 0, transform: flip ? 'scaleY(-1)' : 'none', mt: '-1px', mb: '-1px' }}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" style={{ width: '100%', height: 70, display: 'block' }}>
        <path d={path} fill={color} />
      </svg>
    </Box>
  )
}
