import { Box, Typography } from '@mui/material'
import type { Product } from '../api/types'
import { formatPrice } from '../utils/format'
import Countdown from './Countdown'

interface Props { product: Product; size?: 'small' | 'large'; showCountdown?: boolean }

// Final price, original price struck through, "You save" text and the sale countdown.
export default function PriceTag({ product, size = 'small', showCountdown = false }: Props) {
  const large = size === 'large'
  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.2, flexWrap: 'wrap' }}>
        <Typography variant={large ? 'h4' : 'h6'} fontWeight={800}>
          {formatPrice(product.finalPrice)}
        </Typography>
        {product.isOnSale && (
          <Typography variant={large ? 'h6' : 'body2'} color="text.secondary" sx={{ textDecoration: 'line-through' }}>
            {formatPrice(product.price)}
          </Typography>
        )}
      </Box>
      {product.isOnSale && (
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          You save {formatPrice(product.savedAmount)}
        </Typography>
      )}
      {showCountdown && product.isOnSale && <Countdown endsAt={product.saleEndsAt} sx={{ mt: 0.5 }} />}
    </Box>
  )
}
