import FilterIcon from '@mui/icons-material/TuneRounded'
import SearchIcon from '@mui/icons-material/Search'
import { Box, Button, Card, Chip, Container, Drawer, InputAdornment, MenuItem, Pagination, TextField, Typography, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useQuery } from '@tanstack/react-query'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getProducts } from '../../api/products'
import Seo from '../../components/Seo'
import Filters, { activeFilterTags, type FilterValues } from '../components/Filters'
import FloatingOrbs from '../components/FloatingOrbs'
import ProductGrid from '../components/ProductGrid'
import WaveDivider from '../components/WaveDivider'
import { useBrands } from '../hooks'

const PAGE_SIZE = 12

// Keys that hold a comma separated list in the URL
const listKeys = ['brand', 'processor', 'generation', 'ram'] as const

// One page used for both /laptops and /accessories. Every filter lives in the URL.
export default function ProductListPage({ group }: { group: 'laptops' | 'accessories' }) {
  const isLaptops = group === 'laptops'
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const { data: brands = [] } = useBrands()

  const get = (key: string) => params.get(key) ?? ''
  const list = (key: string) => get(key).split(',').filter(Boolean)
  const num = (key: string) => (get(key) ? Number(get(key)) : null)

  const values: FilterValues = {
    brand: list('brand'), processor: list('processor'), generation: list('generation'), ram: list('ram'),
    storage: get('storage'), screen: get('screen'), condition: get('condition'),
    minPrice: num('minPrice'), maxPrice: num('maxPrice'), onSale: get('onSale') === 'true', inStock: get('inStock') === 'true',
  }
  const sort = get('sort') || 'newest'
  const page = Number(get('page') || 1)

  // Write changed values to the URL and go back to page 1
  const update = (changes: Record<string, unknown>) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      const text = Array.isArray(value) ? value.join(',') : value === null || value === false || value === undefined ? '' : String(value)
      if (text === '') next.delete(key)
      else next.set(key, text)
    })
    if (!('page' in changes)) next.delete('page')
    setParams(next, { replace: true })
  }

  // search box: wait a moment after typing before calling the API
  const [searchText, setSearchText] = useState(get('search'))
  useEffect(() => {
    const timer = setTimeout(() => { if (searchText !== get('search')) update({ search: searchText }) }, 400)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText])

  const { data, isLoading } = useQuery({
    queryKey: ['products', group, params.toString()],
    queryFn: () => getProducts({
      group, sort, page, pageSize: PAGE_SIZE,
      ...Object.fromEntries(listKeys.map((k) => [k, values[k].join(',') || undefined])),
      storage: values.storage || undefined, screen: values.screen || undefined, condition: values.condition || undefined,
      minPrice: values.minPrice ?? undefined, maxPrice: values.maxPrice ?? undefined,
      onSale: values.onSale || undefined, inStock: values.inStock || undefined, search: get('search') || undefined,
    }),
  })

  const tags = activeFilterTags(values, brands, update)
  const clearAll = () => { setSearchText(''); setParams({}, { replace: true }) }
  const title = isLaptops ? 'Laptops' : 'Accessories'

  const filterPanel = <Filters values={values} brands={brands} showLaptopFilters={isLaptops} onChange={update} />

  return (
    <>
      <Seo title={isLaptops ? 'Buy New & Used Laptops in Lahore' : 'Laptop Accessories, RAM, SSD & Chargers'}
        description={isLaptops ? 'Tested new and used laptops in Lahore from HP, Dell, Lenovo, Apple, ASUS and Acer.' : 'RAM, SSD, chargers and laptop accessories in Lahore.'} />

      {/* curved dark banner */}
      <Box sx={{ position: 'relative', background: 'linear-gradient(135deg,#0F2854 0%,#1C4D8D 60%,#1C4D8D 100%)', color: '#fff', pt: { xs: 5, md: 8 }, overflow: 'hidden' }}>
        <FloatingOrbs dark />
        <Container maxWidth="lg" sx={{ position: 'relative', pb: 3 }}>
          <Typography variant="caption" sx={{ color: '#BDE8F5' }}><Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link> / {title}</Typography>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, mt: 1 }}>{title}</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.7)', mt: 1 }}>
              {isLaptops ? 'Every laptop is tested and comes with warranty.' : 'RAM, SSD, chargers and more.'}
            </Typography>
          </motion.div>
        </Container>
        <WaveDivider bg="transparent" color="#fff" />
      </Box>

      <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 6, md: 10 } }}>
        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '280px minmax(0, 1fr)' }, alignItems: 'start' }}>
          {isDesktop && (
            <Card sx={{ position: 'sticky', top: 84, p: 2.5, maxHeight: 'calc(100vh - 110px)', overflowY: 'auto' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif' }}>Filters</Typography>
                {tags.length > 0 && <Button size="small" variant="text" onClick={clearAll} sx={{ color: 'text.secondary', '&::after': { display: 'none' } }}>Clear all</Button>}
              </Box>
              {filterPanel}
            </Card>
          )}

          <Box>
            <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
              <TextField placeholder={`Search ${title.toLowerCase()}...`} value={searchText} onChange={(e) => setSearchText(e.target.value)} sx={{ flex: 1, minWidth: 200 }}
                slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
              <TextField select label="Sort by" value={sort} onChange={(e) => update({ sort: e.target.value })} sx={{ minWidth: 200 }}>
                <MenuItem value="newest">Newest</MenuItem>
                <MenuItem value="price_asc">Price: Low to High</MenuItem>
                <MenuItem value="price_desc">Price: High to Low</MenuItem>
                <MenuItem value="discount">Biggest Discount</MenuItem>
              </TextField>
              {!isDesktop && <Button variant="outlined" startIcon={<FilterIcon />} onClick={() => setFiltersOpen(true)}>Filters{tags.length ? ` (${tags.length})` : ''}</Button>}
            </Box>

            {/* active filters + result count */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 3, minHeight: 36 }}>
              <Typography color="text.secondary" sx={{ mr: 1 }}>{data ? `${data.totalCount} product${data.totalCount === 1 ? '' : 's'}` : 'Loading...'}</Typography>
              <AnimatePresence>
                {tags.map((tag) => (
                  <motion.div key={tag.key} layout initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.2 }}>
                    <Chip label={tag.label} onDelete={tag.remove} size="small" sx={{ bgcolor: '#0F2854', color: '#fff', '& .MuiChip-deleteIcon': { color: 'rgba(255,255,255,.7)' } }} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </Box>

            <ProductGrid products={data?.items} loading={isLoading} skeletons={PAGE_SIZE} columns={{ xs: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }} />

            {data && data.totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination count={data.totalPages} page={page} shape="rounded"
                  onChange={(_, p) => { update({ page: String(p) }); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                  sx={{ '& .Mui-selected': { bgcolor: '#0F2854 !important', color: '#fff' } }} />
              </Box>
            )}
          </Box>
        </Box>
      </Container>

      <Drawer anchor="bottom" open={filtersOpen} onClose={() => setFiltersOpen(false)} slotProps={{ paper: { sx: { p: 3, borderRadius: '24px 24px 0 0', maxHeight: '88vh' } } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif' }}>Filters</Typography>
          {tags.length > 0 && <Button size="small" variant="text" onClick={clearAll}>Clear all</Button>}
        </Box>
        {filterPanel}
        <Button sx={{ mt: 2 }} onClick={() => setFiltersOpen(false)}>Show {data?.totalCount ?? ''} results</Button>
      </Drawer>
    </>
  )
}
