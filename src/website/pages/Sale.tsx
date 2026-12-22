import { Box, Container, Pagination, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getProducts } from '../../api/products'
import Countdown from '../../components/Countdown'
import Seo from '../../components/Seo'
import { imageUrl } from '../../utils/format'
import FloatingOrbs from '../components/FloatingOrbs'
import ProductGrid from '../components/ProductGrid'
import WaveDivider from '../components/WaveDivider'
import { useActiveCampaign } from '../hooks'

export default function Sale() {
  const [page, setPage] = useState(1)
  const { campaign } = useActiveCampaign()
  const { data, isLoading } = useQuery({
    queryKey: ['sale', page],
    queryFn: () => getProducts({ onSale: true, sort: 'discount', page, pageSize: 12 }),
  })

  return (
    <>
      <Seo title="Sale - Laptop Deals in Lahore" description="Discounted laptops and accessories at CC Laptop. Limited time offers." />
      {/* Active campaign banner with curved bottom edge */}
      <Box sx={{
        position: 'relative', color: '#fff', textAlign: 'center', pt: { xs: 7, md: 11 }, overflow: 'hidden',
        backgroundImage: campaign?.bannerImageUrl ? `linear-gradient(rgba(15,40,84,.65),rgba(15,40,84,.65)), url(${imageUrl(campaign.bannerImageUrl)})` : 'linear-gradient(135deg,#0F2854,#1C4D8D 55%,#1C4D8D)',
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <FloatingOrbs dark />
        <Container maxWidth="md" sx={{ position: 'relative', pb: 3 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Typography variant="overline" sx={{ opacity: 0.7, letterSpacing: '0.25em' }}>{campaign ? 'RUNNING NOW' : 'DEALS'}</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '4rem' } }}>{campaign ? campaign.title : 'Hot deals'}</Typography>
            {campaign && <Countdown endsAt={campaign.endDate} sx={{ mt: 2, fontSize: '1.1rem', opacity: 0.9 }} />}
          </motion.div>
        </Container>
        <WaveDivider bg="transparent" color="#fff" variant="deep" />
      </Box>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <ProductGrid products={data?.items} loading={isLoading} skeletons={8} />
        {data && data.totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><Pagination count={data.totalPages} page={page} onChange={(_, p) => setPage(p)} /></Box>
        )}
      </Container>
    </>
  )
}
