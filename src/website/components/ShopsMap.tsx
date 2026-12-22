import PhoneIcon from '@mui/icons-material/PhoneOutlined'
import PlaceIcon from '@mui/icons-material/PlaceOutlined'
import { Box, Card, Skeleton, Typography } from '@mui/material'
import type { Shop } from '../../api/types'
import Reveal from './Reveal'

// Both shop locations with their maps
export default function ShopsMap({ shops }: { shops?: Shop[] }) {
  if (!shops) return <Skeleton variant="rounded" height={320} />
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
      {shops.map((shop, i) => (
        <Reveal key={shop.id} delay={i * 0.1}>
          <Card sx={{ overflow: 'hidden', height: '100%' }}>
            {shop.mapUrl && <Box component="iframe" src={shop.mapUrl} title={shop.name} loading="lazy" sx={{ border: 0, width: '100%', height: 240, display: 'block' }} />}
            <Box sx={{ p: 3 }}>
              <Typography variant="h6">{shop.name}</Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 1.5, color: 'text.secondary' }}><PlaceIcon fontSize="small" /><Typography variant="body2">{shop.address}</Typography></Box>
              <Box sx={{ display: 'flex', gap: 1, mt: 1, color: 'text.secondary' }}><PhoneIcon fontSize="small" /><Typography variant="body2">{shop.phone}</Typography></Box>
            </Box>
          </Card>
        </Reveal>
      ))}
    </Box>
  )
}
