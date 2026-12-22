import { Box, Container, Typography } from '@mui/material'
import Seo from '../../components/Seo'
import Reveal from '../components/Reveal'
import FloatingOrbs from '../components/FloatingOrbs'
import Section from '../components/Section'
import WaveDivider from '../components/WaveDivider'
import ShopsMap from '../components/ShopsMap'
import { useSettings, useShops } from '../hooks'

export default function About() {
  const { data: settings } = useSettings()
  const { data: shops } = useShops()
  return (
    <>
      <Seo title="About Us" description="CC Laptop - tested new and used laptops, parts and accessories in Lahore." />
      <Box sx={{ position: 'relative', background: 'linear-gradient(180deg,#F2F8FC 0%,#E3EEF7 100%)', pt: { xs: 6, md: 10 }, overflow: 'hidden' }}>
        <FloatingOrbs />
        <Container maxWidth="md" sx={{ position: 'relative', pb: 4 }}>
          <Reveal>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, mb: 3 }}>About CC Laptop</Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.15rem', whiteSpace: 'pre-line' }}>{settings?.aboutText}</Typography>
          </Reveal>
        </Container>
        <WaveDivider bg="transparent" color="#fff" />
      </Box>
      <Section eyebrow="FIND US" title="Our shops" center><ShopsMap shops={shops} /></Section>
    </>
  )
}
