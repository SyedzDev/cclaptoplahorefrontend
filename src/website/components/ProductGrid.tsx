import { Box, Typography } from '@mui/material'
import type { Product } from '../../api/types'
import { ProductGridSkeleton } from '../../components/Loader'
import ProductCard from './ProductCard'

interface Props { products?: Product[]; loading?: boolean; skeletons?: number; columns?: object }

// Responsive grid of product cards with skeletons and an empty message.
export default function ProductGrid({ products, loading, skeletons = 4, columns }: Props) {
  const gridColumns = columns ?? { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }
  if (!loading && products?.length === 0)
    return <Typography color="text.secondary" sx={{ py: 6, textAlign: 'center' }}>No products found.</Typography>
  return (
    <Box sx={{ display: 'grid', gap: { xs: 1.5, md: 3 }, gridTemplateColumns: gridColumns }}>
      {loading ? <ProductGridSkeleton count={skeletons} /> : products?.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
    </Box>
  )
}
