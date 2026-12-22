import { Box, Card, Skeleton, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { adminGetStats } from '../../api/dashboard'
import PageHeader from '../components/PageHeader'

export default function Dashboard() {
  const { data } = useQuery({ queryKey: ['admin-stats'], queryFn: adminGetStats })

  const cards = [
    { label: 'Total products', value: data?.totalProducts },
    { label: 'Out of stock', value: data?.outOfStock },
    { label: 'Products on sale', value: data?.productsOnSale },
    { label: 'New inquiries', value: data?.newInquiries },
  ]

  return (
    <>
      <PageHeader title="Dashboard" subtitle="A quick look at your shop" />
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
        {cards.map((card) => (
          <Card key={card.label} sx={{ p: 3 }}>
            <Typography color="text.secondary" variant="body2">{card.label}</Typography>
            {data ? <Typography variant="h3" sx={{ mt: 1 }}>{card.value}</Typography> : <Skeleton width={60} height={56} />}
          </Card>
        ))}
      </Box>
      <Card sx={{ p: 3, mt: 2 }}>
        <Typography color="text.secondary" variant="body2">Active campaign</Typography>
        <Typography variant="h5" sx={{ mt: 1 }}>{data ? data.activeCampaign ?? 'No campaign is running' : <Skeleton width={260} />}</Typography>
      </Card>
    </>
  )
}
