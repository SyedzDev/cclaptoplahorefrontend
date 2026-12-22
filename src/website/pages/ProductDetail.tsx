import PhoneIcon from '@mui/icons-material/Phone'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { Box, Button, Chip, Container, Skeleton, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct, getRelatedProducts } from '../../api/products'
import PriceTag from '../../components/PriceTag'
import Seo from '../../components/Seo'
import { formatPrice, imageUrl, whatsappLink } from '../../utils/format'
import ProductGrid from '../components/ProductGrid'
import { useSettings } from '../hooks'

// Image with zoom: the picture follows the mouse while hovering.
function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const [origin, setOrigin] = useState('50% 50%')
  const [zoomed, setZoomed] = useState(false)
  return (
    <Box
      onMouseEnter={() => setZoomed(true)} onMouseLeave={() => setZoomed(false)}
      onMouseMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect()
        setOrigin(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`)
      }}
      sx={{ aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 4, bgcolor: '#E8F2F9', cursor: 'zoom-in', border: '1px solid #D6E5F1' }}>
      <Box component="img" src={src} alt={alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .2s', transformOrigin: origin, transform: zoomed ? 'scale(2)' : 'scale(1)' }} />
    </Box>
  )
}

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const [selected, setSelected] = useState(0)
  const { data: settings } = useSettings()
  const { data: product, isLoading, isError } = useQuery({ queryKey: ['product', slug], queryFn: () => getProduct(slug) })
  const { data: related, isLoading: relatedLoading } = useQuery({ queryKey: ['related', slug], queryFn: () => getRelatedProducts(slug) })

  if (isLoading)
    return (
      <Container maxWidth="lg" sx={{ py: 6, display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Skeleton variant="rounded" height={420} /><Box><Skeleton height={50} /><Skeleton width="40%" height={40} /><Skeleton height={200} /></Box>
      </Container>
    )
  if (isError || !product)
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4">Product not found</Typography>
        <Button component={Link} to="/laptops" sx={{ mt: 3 }}>Browse laptops</Button>
      </Container>
    )

  const images = product.images.length > 0 ? product.images.map((i) => imageUrl(i.imageUrl)) : [imageUrl(null)]
  const specs: [string, string | null][] = [
    ['Brand', product.brandName], ['Condition', product.condition], ['Processor', product.processor],
    ['Generation', product.generation], ['RAM', product.ram], ['Storage', product.storage],
    ['Screen', product.screen], ['Graphics', product.gpu], ['Battery', product.battery], ['Warranty', product.warranty],
  ]

  // Pre-filled WhatsApp message with name, final price, discount and link
  const message = [
    `Hello CC Laptop, I want to order:`,
    product.title,
    `Price: ${formatPrice(product.finalPrice)}${product.isOnSale ? ` (${product.effectiveDiscountPercent}% off, was ${formatPrice(product.price)})` : ''}`,
    window.location.href,
  ].join('\n')

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Seo title={product.seoTitle || product.title} description={product.seoDescription || `${product.title} - ${formatPrice(product.finalPrice)} at CC Laptop.`} image={images[0]} />
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, alignItems: 'start' }}>
        <Box>
          <ZoomImage src={images[selected] ?? images[0]} alt={product.title} />
          {images.length > 1 && (
            <Box sx={{ display: 'flex', gap: 1.5, mt: 2, flexWrap: 'wrap' }}>
              {images.map((src, i) => (
                <Box key={src} component="img" src={src} onClick={() => setSelected(i)}
                  sx={{ width: 76, height: 76, objectFit: 'cover', borderRadius: 2, cursor: 'pointer', border: i === selected ? '2px solid #0F2854' : '2px solid transparent', opacity: i === selected ? 1 : 0.7 }} />
              ))}
            </Box>
          )}
        </Box>

        <Box>
          <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
            {product.isOnSale && <Chip label={`-${product.effectiveDiscountPercent}%`} sx={{ bgcolor: 'primary.main', color: '#fff' }} />}
            <Chip label={product.inStock ? 'In stock' : 'Out of stock'} variant="outlined" />
          </Box>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, mb: 2 }}>{product.title}</Typography>
          <PriceTag product={product} size="large" showCountdown />
          {product.saleTitle && <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{product.saleTitle}</Typography>}

          <Box sx={{ display: 'flex', gap: 2, my: 4, flexWrap: 'wrap' }}>
            <Button component="a" size="large" startIcon={<WhatsAppIcon />} target="_blank" rel="noreferrer"
              href={whatsappLink(settings?.whatsAppNumber ?? '923259008989', message)}>Order on WhatsApp</Button>
            <Button component="a" variant="outlined" size="large" startIcon={<PhoneIcon />} href={`tel:${settings?.phone ?? ''}`}>Call</Button>
          </Box>

          {product.description && <Typography color="text.secondary" sx={{ mb: 3 }}>{product.description}</Typography>}

          <Typography variant="h6" sx={{ mb: 1 }}>Specifications</Typography>
          <Table size="small">
            <TableBody>
              {specs.filter(([, value]) => value).map(([label, value]) => (
                <TableRow key={label}>
                  <TableCell sx={{ color: 'text.secondary', width: '40%', pl: 0 }}>{label}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      {(relatedLoading || (related?.length ?? 0) > 0) && (
        <Box sx={{ mt: 10 }}>
          <Typography variant="h4" sx={{ mb: 3 }}>You may also like</Typography>
          <ProductGrid products={related} loading={relatedLoading} />
        </Box>
      )}
    </Container>
  )
}
