import { Box, Typography } from '@mui/material'
import type { Brand } from '../../api/types'
import { imageUrl } from '../../utils/format'

// Auto-scrolling strip of brand logos (names when a brand has no logo)
export default function BrandsStrip({ brands }: { brands: Brand[] }) {
  if (brands.length === 0) return null
  const items = [...brands, ...brands, ...brands, ...brands] // repeated so the loop looks endless
  return (
    <Box sx={{ overflow: 'hidden', py: 3, maskImage: 'linear-gradient(90deg, transparent, #0F2854 12%, #0F2854 88%, transparent)' }}>
      <Box sx={{
        display: 'flex', gap: 8, width: 'max-content', alignItems: 'center',
        animation: 'scroll 28s linear infinite',
        '@keyframes scroll': { to: { transform: 'translateX(-25%)' } },
        '&:hover': { animationPlayState: 'paused' },
      }}>
        {items.map((brand, i) => brand.logoUrl
          ? <Box key={i} component="img" src={imageUrl(brand.logoUrl)} alt={brand.name} sx={{ height: 36, filter: 'grayscale(1)', opacity: 0.7 }} />
          : <Typography key={i} variant="h5" sx={{ color: '#7FA3C7', fontWeight: 800, letterSpacing: '-0.02em' }}>{brand.name}</Typography>)}
      </Box>
    </Box>
  )
}
