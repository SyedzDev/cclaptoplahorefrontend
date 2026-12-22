import ArrowIcon from '@mui/icons-material/ArrowForward'
import DevicesIcon from '@mui/icons-material/DevicesOther'
import LaptopIcon from '@mui/icons-material/LaptopMac'
import MemoryIcon from '@mui/icons-material/Memory'
import PowerIcon from '@mui/icons-material/PowerOutlined'
import SdStorageIcon from '@mui/icons-material/SdStorage'
import ShieldIcon from '@mui/icons-material/ShieldOutlined'
import SellIcon from '@mui/icons-material/SellOutlined'
import StarIcon from '@mui/icons-material/Star'
import VerifiedIcon from '@mui/icons-material/VerifiedOutlined'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { Box, Button, Card, Container, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../../api/products'
import Seo from '../../components/Seo'
import { colors } from '../../theme/theme'
import { whatsappLink } from '../../utils/format'
import AnimatedCounter from '../components/AnimatedCounter'
import BrandsStrip from '../components/BrandsStrip'
import FloatingOrbs from '../components/FloatingOrbs'
import HeroVisual from '../components/HeroVisual'
import ProductGrid from '../components/ProductGrid'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import ShopsMap from '../components/ShopsMap'
import SplitHeading from '../components/SplitHeading'
import WaveDivider from '../components/WaveDivider'
import { useBrands, useCategories, useSettings, useShops } from '../hooks'

// Add real customer reviews here; the section stays hidden while the list is empty.
const reviews: { name: string; text: string }[] = []

const reasons = [
  { icon: <VerifiedIcon fontSize="large" />, title: 'Every laptop tested', text: 'Each laptop is checked by our technicians before it reaches you.' },
  { icon: <ShieldIcon fontSize="large" />, title: 'Warranty included', text: 'Shop warranty on laptops and parts, so you are never on your own.' },
  { icon: <SellIcon fontSize="large" />, title: 'Best price in Lahore', text: 'Fair, clear prices with real discounts and seasonal sales.' },
]

const trust = ['Tested before sale', 'Shop warranty', 'Best prices']

const categoryIcons: Record<string, ReactNode> = {
  laptops: <LaptopIcon sx={{ fontSize: 38 }} />, ram: <MemoryIcon sx={{ fontSize: 38 }} />,
  ssd: <SdStorageIcon sx={{ fontSize: 38 }} />, chargers: <PowerIcon sx={{ fontSize: 38 }} />,
}

export default function Home() {
  const { data: settings } = useSettings()
  const { data: brands } = useBrands()
  const { data: categories } = useCategories()
  const { data: shops } = useShops()
  const hot = useQuery({ queryKey: ['hot-deals'], queryFn: () => getProducts({ onSale: true, sort: 'discount', pageSize: 4 }) })
  const featured = useQuery({ queryKey: ['featured'], queryFn: () => getProducts({ featured: true, group: 'laptops', pageSize: 4 }) })

  return (
    <>
      <Seo title="CC Laptop | New & Used Laptops in Lahore" description="Buy tested new and used laptops, RAM, SSD and accessories in Lahore. HP, Dell, Lenovo, Apple, ASUS and Acer at the best prices." />

      {/* ---------- Hero ---------- */}
      <Box sx={{ position: 'relative', background: 'linear-gradient(180deg,#F2F8FC 0%,#E3EEF7 100%)', overflow: 'hidden' }}>
        <FloatingOrbs />
        <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 5, md: 9 }, display: 'grid', gap: 4, alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '1fr 1.1fr' } }}>
          <Box>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.8, py: 0.6, borderRadius: 99, bgcolor: '#fff', border: `1px solid ${colors.border}`, boxShadow: '0 4px 14px rgba(15,40,84,.05)' }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#0F2854', animation: 'pulse 2s infinite', '@keyframes pulse': { '0%': { boxShadow: '0 0 0 0 rgba(15,40,84,.35)' }, '70%': { boxShadow: '0 0 0 9px rgba(15,40,84,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(15,40,84,0)' } } }} />
                <Typography variant="caption" fontWeight={700} letterSpacing="0.14em">NEW ARRIVAL</Typography>
              </Box>
            </motion.div>

            <SplitHeading lines={['Buy New & Used Laptops in Lahore, Pakistan at Best Prices']} accent={['best', 'prices']} sx={{ fontSize: { xs: '2rem', sm: '2.6rem', md: '2.9rem' }, my: 3 }} />

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }}>
              <Typography variant="h5" component="h2" fontWeight={700} sx={{ mb: 1.5 }}>
                Find Your Perfect Laptop in Lahore
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: '1.15rem', maxWidth: 500, mb: 4 }}>
                Shop new and used laptops in Lahore at the best prices. Explore HP, Dell, Lenovo, Acer and Apple MacBook laptops at affordable rates.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button component={Link} to="/laptops" size="large" endIcon={<ArrowIcon />}>Browse Laptops</Button>
                <Button component="a" variant="outlined" size="large" startIcon={<WhatsAppIcon />} target="_blank" rel="noreferrer"
                  href={whatsappLink(settings?.whatsAppNumber ?? '923259008989', 'Hello CC Laptop, I am looking for a laptop.')}>WhatsApp Us</Button>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.2, mt: 4, flexWrap: 'wrap' }}>
                {trust.map((t, i) => (
                  <motion.div key={t} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.12, type: 'spring', stiffness: 260, damping: 18 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7, px: 1.6, py: 0.7, borderRadius: 99, bgcolor: 'rgba(255,255,255,.8)', border: `1px solid ${colors.border}` }}>
                      <VerifiedIcon sx={{ fontSize: 16 }} /><Typography variant="caption" fontWeight={600}>{t}</Typography>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Box>

          {/* laptop with a curved gradient backdrop and slowly turning rings */}
          <Box sx={{ position: 'relative' }}>
            <Box sx={{ position: 'absolute', inset: { xs: '8% 0', md: '4% -4% 0 4%' }, borderRadius: '48% 52% 46% 54% / 55% 45% 55% 45%', background: 'linear-gradient(145deg,#FFFFFF 0%,#CFE2F2 60%,#A9C9E3 100%)', opacity: 0.75, animation: 'morph 12s ease-in-out infinite',
              '@keyframes morph': { '0%,100%': { borderRadius: '48% 52% 46% 54% / 55% 45% 55% 45%' }, '50%': { borderRadius: '56% 44% 55% 45% / 46% 56% 44% 54%' } } }} />
            <Box component={motion.div} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              sx={{ position: 'absolute', inset: '2% 6%', borderRadius: '50%', border: '1.5px dashed rgba(15,40,84,.18)' }} />
            <Box component={motion.div} animate={{ rotate: -360 }} transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              sx={{ position: 'absolute', inset: '12% 16%', borderRadius: '50%', border: '1px solid rgba(15,40,84,.1)' }} />
            <Box sx={{ position: 'relative' }}><HeroVisual /></Box>
          </Box>
        </Container>
        <WaveDivider bg="transparent" color="#FFFFFF" />
      </Box>

      {/* ---------- Hot deals ---------- */}
      {(hot.isLoading || (hot.data?.items.length ?? 0) > 0) && (
        <Section eyebrow="LIMITED TIME" title="Hot Deals" subtitle="Biggest discounts right now" action={<Button component={Link} to="/sale" variant="outlined" endIcon={<ArrowIcon />}>See all deals</Button>}>
          <ProductGrid products={hot.data?.items} loading={hot.isLoading} />
        </Section>
      )}
      <WaveDivider bg="#fff" color="#F2F8FC" variant="deep" />

      {/* ---------- Featured ---------- */}
      <Section grey eyebrow="HAND PICKED" title="Featured Laptops" action={<Button component={Link} to="/laptops" variant="outlined" endIcon={<ArrowIcon />}>View all laptops</Button>}>
        <ProductGrid products={featured.data?.items} loading={featured.isLoading} />
      </Section>

      {/* ---------- Brands ---------- */}
      <Box sx={{ py: 3, bgcolor: '#F2F8FC' }}><BrandsStrip brands={brands ?? []} /></Box>
      <WaveDivider bg="#F2F8FC" color="#fff" />

      {/* ---------- Categories ---------- */}
      <Section eyebrow="EXPLORE" title="Shop by category" center>
        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(5, 1fr)' } }}>
          {categories?.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.07}>
              <Card component={Link} to={category.slug === 'laptops' ? '/laptops' : '/accessories'}
                sx={{ position: 'relative', display: 'grid', placeItems: 'center', gap: 1, height: 168, textDecoration: 'none', color: 'inherit', overflow: 'hidden',
                  background: 'linear-gradient(150deg,#FFFFFF 0%,#E3EEF7 100%)', transition: 'transform .35s, box-shadow .35s',
                  '&::before': { content: '""', position: 'absolute', width: 170, height: 170, borderRadius: '50%', right: -60, top: -70, background: 'linear-gradient(145deg,#D6E5F1,#A9C9E3)', opacity: 0.6, transition: 'transform .5s' },
                  '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 28px 60px rgba(15,40,84,.14)' }, '&:hover::before': { transform: 'scale(1.5)' },
                  '&:hover .cat-icon': { bgcolor: 'primary.main', color: '#fff', transform: 'rotate(-8deg) scale(1.08)' } }}>
                <Box className="cat-icon" sx={{ position: 'relative', width: 64, height: 64, borderRadius: '50%', bgcolor: '#fff', border: `1px solid ${colors.border}`, display: 'grid', placeItems: 'center', transition: 'all .35s' }}>
                  {categoryIcons[category.slug] ?? <DevicesIcon sx={{ fontSize: 38 }} />}
                </Box>
                <Typography variant="h6" sx={{ position: 'relative' }}>{category.name}</Typography>
              </Card>
            </Reveal>
          ))}
        </Box>
      </Section>

      {/* ---------- Why choose us (dark) ---------- */}
      <WaveDivider bg="#fff" color="#0F2854" variant="deep" />
      <Box sx={{ position: 'relative', background: 'linear-gradient(180deg,#0F2854 0%,#1C4D8D 100%)', color: '#fff', py: { xs: 6, md: 9 }, overflow: 'hidden' }}>
        <FloatingOrbs dark />
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="overline" sx={{ letterSpacing: '0.22em', color: '#BDE8F5' }}>OUR PROMISE</Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.9rem' } }}>Why choose us</Typography>
          </Box>
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.12}>
                <Box sx={{ p: 4, height: '100%', borderRadius: 4, bgcolor: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.14)', backdropFilter: 'blur(8px)', transition: 'transform .35s, background-color .35s, border-color .35s',
                  '&:hover': { transform: 'translateY(-8px)', bgcolor: 'rgba(255,255,255,.1)', borderColor: 'rgba(255,255,255,.35)' },
                  '&:hover .why-icon': { transform: 'rotateY(180deg)' } }}>
                  <Box className="why-icon" sx={{ width: 60, height: 60, borderRadius: 3, background: 'linear-gradient(145deg,#fff,#A9C9E3)', color: '#0F2854', display: 'grid', placeItems: 'center', mb: 2.5, transition: 'transform .7s' }}>{r.icon}</Box>
                  <Typography variant="h6">{r.title}</Typography>
                  <Typography sx={{ mt: 1, color: 'rgba(255,255,255,.7)' }}>{r.text}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
          <Box sx={{ display: 'grid', gap: 3, mt: 9, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
            <AnimatedCounter light to={2} label="Shops in Lahore" />
            <AnimatedCounter light to={100} suffix="%" label="Laptops tested" />
            <AnimatedCounter light to={6} suffix="+" label="Top brands" />
          </Box>
        </Container>
      </Box>
      <WaveDivider bg="#1C4D8D" color="#F2F8FC" variant="deep" />

      {/* ---------- Reviews ---------- */}
      {reviews.length > 0 && (
        <>
          <Section grey eyebrow="TESTIMONIALS" title="What customers say" center>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
              {reviews.map((review, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <Card sx={{ p: 3.5, height: '100%', transition: 'transform .3s', '&:hover': { transform: 'translateY(-6px)' } }}>
                    <Typography sx={{ fontFamily: '"Playfair Display", serif', fontSize: 56, lineHeight: 0.6, color: '#B5CFE4' }}>“</Typography>
                    <Box sx={{ color: '#0F2854', display: 'flex', mb: 1.5 }}>{Array.from({ length: 5 }).map((_, s) => (
                      <motion.span key={s} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + s * 0.08, type: 'spring' }} style={{ display: 'flex' }}><StarIcon fontSize="small" /></motion.span>
                    ))}</Box>
                    <Typography>{review.text}</Typography>
                    <Typography fontWeight={700} sx={{ mt: 2 }}>{review.name}</Typography>
                  </Card>
                </Reveal>
              ))}
            </Box>
          </Section>
          <WaveDivider bg="#F2F8FC" color="#fff" />
        </>
      )}

      {/* ---------- Shops ---------- */}
      <Section eyebrow="FIND US" title="Visit our shops" subtitle="Come and see the laptops in person" center>
        <ShopsMap shops={shops} />
      </Section>
    </>
  )
}
