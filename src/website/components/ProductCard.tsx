import ArrowIcon from '@mui/icons-material/ArrowOutward'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { Box, Card, Chip, Typography } from '@mui/material'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import PriceTag from '../../components/PriceTag'
import type { Product } from '../../api/types'
import { formatPrice, imageUrl, whatsappLink } from '../../utils/format'
import { useSettings } from '../hooks'

export const productPath = (p: Product) => `/${p.categorySlug === 'laptops' ? 'laptops' : 'accessories'}/${p.slug}`

// White card with a subtle 3D tilt on hover and the discount badge in the corner.
export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { data: settings } = useSettings()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - box.left) / box.width - 0.5)
    y.set((e.clientY - box.top) / box.height - 0.5)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  // WhatsApp message with name, final price, discount and link
  const message = [
    'Hello CC Laptop, I want to order:',
    product.title,
    `Price: ${formatPrice(product.finalPrice)}${product.isOnSale ? ` (${product.effectiveDiscountPercent}% off, was ${formatPrice(product.price)})` : ''}`,
    `${window.location.origin}${productPath(product)}`,
  ].join('\n')

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      style={{ perspective: 900, height: '100%' }}
    >
      <motion.div onMouseMove={onMove} onMouseLeave={onLeave} style={{ rotateX, rotateY, transformStyle: 'preserve-3d', height: '100%' }}>
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', transition: 'box-shadow .3s', '&:hover': { boxShadow: '0 24px 60px rgba(15,40,84,.14)' } }}>
          {product.isOnSale && (
            <Chip label={`-${product.effectiveDiscountPercent}%`} size="small"
              sx={{ position: 'absolute', top: 12, left: 12, zIndex: 1, bgcolor: 'primary.main', color: '#fff', fontWeight: 700 }} />
          )}
          {!product.inStock && (
            <Chip label="Out of stock" size="small" variant="outlined" sx={{ position: 'absolute', top: 12, right: 12, zIndex: 1, bgcolor: '#fff' }} />
          )}
          <Box component={Link} to={productPath(product)} sx={{ display: 'block', flex: 1, textDecoration: 'none', color: 'inherit' }}>
          <Box sx={{ aspectRatio: '4 / 3', background: 'linear-gradient(145deg,#E8F2F9,#D6E5F1)', display: 'grid', placeItems: 'center', overflow: 'hidden', position: 'relative',
            // a light streak sweeps across the picture on hover
            '&::after': { content: '""', position: 'absolute', top: 0, left: '-70%', width: '45%', height: '100%', background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent)', transform: 'skewX(-18deg)', transition: 'left .8s ease' },
            '.MuiCard-root:hover &::after': { left: '130%' } }}>
            <Box component="img" src={imageUrl(product.images[0]?.imageUrl)} alt={product.title} loading="lazy"
              sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .5s', '.MuiCard-root:hover &': { transform: 'scale(1.05)' } }} />
          </Box>
          <Box sx={{ p: { xs: 1.5, sm: 2.5 } }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              {[product.brandName, product.condition].filter(Boolean).join(' · ')}
            </Typography>
            <Typography fontWeight={700} sx={{ mt: 0.3, mb: 1, minHeight: 48, lineHeight: 1.3 }}>{product.title}</Typography>
            <Typography variant="body2" color="text.secondary" noWrap sx={{ mb: 1.5 }}>
              {[product.processor, product.ram, product.storage].filter(Boolean).join(' · ') || ' '}
            </Typography>
            <PriceTag product={product} />
          </Box>
          </Box>

          {/* animated order button (opens WhatsApp with this product) */}
          <Box sx={{ px: { xs: 1.5, sm: 2.5 }, pb: { xs: 1.5, sm: 2.5 } }}>
            <Box component="a" href={whatsappLink(settings?.whatsAppNumber ?? '923259008989', message)} target="_blank" rel="noreferrer"
              sx={{
                position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, py: 1.2, borderRadius: 99,
                textDecoration: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                bgcolor: product.inStock ? '#0F2854' : '#fff', color: product.inStock ? '#fff' : '#0F2854', border: '1.5px solid #0F2854',
                animation: product.inStock ? 'orderGlow 2.8s infinite' : 'none',
                transition: 'transform .25s, box-shadow .25s',
                '@keyframes orderGlow': { '0%': { boxShadow: '0 0 0 0 rgba(15,40,84,.4)' }, '70%': { boxShadow: '0 0 0 10px rgba(15,40,84,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(15,40,84,0)' } },
                // a light streak crosses the button again and again
                '&::before': { content: '""', position: 'absolute', top: 0, left: '-60%', width: '40%', height: '100%', transform: 'skewX(-20deg)', background: `linear-gradient(100deg, transparent, ${product.inStock ? 'rgba(255,255,255,.35)' : 'rgba(15,40,84,.08)'}, transparent)`, animation: 'orderShine 3.4s infinite' },
                '@keyframes orderShine': { '0%,55%': { left: '-60%' }, '100%': { left: '130%' } },
                '&:hover': { transform: 'translateY(-3px) scale(1.02)', boxShadow: '0 14px 30px rgba(15,40,84,.25)', animation: 'none' },
                '&:hover .order-arrow': { transform: 'translate(3px,-3px)' },
                '&:hover .order-icon': { animation: 'none', transform: 'rotate(-12deg) scale(1.15)' },
              }}>
              <WhatsAppIcon className="order-icon" sx={{ fontSize: 20, animation: 'orderBounce 2.4s infinite', '@keyframes orderBounce': { '0%,60%,100%': { transform: 'translateY(0)' }, '70%': { transform: 'translateY(-4px)' }, '80%': { transform: 'translateY(0)' }, '88%': { transform: 'translateY(-2px)' } }, transition: 'transform .25s' }} />
              {product.inStock ? 'Order now' : 'Ask availability'}
              <ArrowIcon className="order-arrow" sx={{ fontSize: 18, transition: 'transform .25s' }} />
            </Box>
          </Box>
        </Card>
      </motion.div>
    </motion.div>
  )
}
