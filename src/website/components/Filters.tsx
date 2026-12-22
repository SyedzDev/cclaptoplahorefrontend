import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { Box, Checkbox, Chip, Collapse, FormControlLabel, Slider, Switch, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { useEffect, useState, type ReactNode } from 'react'
import type { Brand } from '../../api/types'
import { formatPrice } from '../../utils/format'

export interface FilterValues {
  brand: string[]
  processor: string[]
  generation: string[]
  ram: string[]
  storage: string
  screen: string
  condition: string
  minPrice: number | null
  maxPrice: number | null
  onSale: boolean
  inStock: boolean
}

export const PRICE_MAX = 300000
const PRICE_STEP = 5000

// Options shown as chips. `value` is what the API receives.
const processors = [
  { value: 'i3', label: 'Core i3' }, { value: 'i5', label: 'Core i5' }, { value: 'i7', label: 'Core i7' },
  { value: 'i9', label: 'Core i9' }, { value: 'Ryzen', label: 'Ryzen' }, { value: 'Apple M', label: 'Apple M' },
]
const generations = ['6th Gen', '7th Gen', '8th Gen', '9th Gen', '10th Gen', '11th Gen', '12th Gen', 'M1']
const rams = ['4GB', '8GB', '16GB', '32GB']
const storages = [{ value: '128', label: '128 GB' }, { value: '256', label: '256 GB' }, { value: '512', label: '512 GB' }, { value: '1TB', label: '1 TB' }]
const screens = [{ value: '13', label: '13"' }, { value: '14', label: '14"' }, { value: '15', label: '15.6"' }, { value: '17', label: '17"' }]
const pricePresets = [
  { label: 'Under Rs 50k', min: null, max: 50000 },
  { label: 'Rs 50k – 100k', min: 50000, max: 100000 },
  { label: 'Rs 100k – 200k', min: 100000, max: 200000 },
  { label: 'Over Rs 200k', min: 200000, max: null },
]

// Collapsible block with a title
function FilterSection({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <Box sx={{ py: 1.8, borderBottom: '1px solid #E8F1F8', '&:last-of-type': { borderBottom: 0 } }}>
      <Box onClick={() => setOpen(!open)} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', userSelect: 'none' }}>
        <Typography variant="overline" sx={{ letterSpacing: '0.16em', fontWeight: 700, lineHeight: 2 }}>{title}</Typography>
        <ExpandMoreIcon fontSize="small" sx={{ transition: 'transform .3s', transform: open ? 'rotate(180deg)' : 'none', color: 'text.secondary' }} />
      </Box>
      <Collapse in={open} timeout={300}><Box sx={{ pt: 1 }}>{children}</Box></Collapse>
    </Box>
  )
}

// One selectable pill
function Pill({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <Chip label={label} onClick={onClick} variant={selected ? 'filled' : 'outlined'}
      sx={{
        borderRadius: 99, height: 34, fontWeight: 600, transition: 'all .2s',
        ...(selected ? { bgcolor: 'primary.main', color: '#fff', '&:hover': { bgcolor: 'primary.main' } } : { bgcolor: '#fff', borderColor: '#B5CFE4', '&:hover': { borderColor: '#0F2854', bgcolor: '#F2F8FC' } }),
      }} />
  )
}

interface Props {
  values: FilterValues
  brands: Brand[]
  showLaptopFilters: boolean
  onChange: (changes: Partial<FilterValues>) => void
}

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

export default function Filters({ values, brands, showLaptopFilters, onChange }: Props) {
  // slider moves freely, and the API is called only when released
  const [range, setRange] = useState<[number, number]>([values.minPrice ?? 0, values.maxPrice ?? PRICE_MAX])
  useEffect(() => { setRange([values.minPrice ?? 0, values.maxPrice ?? PRICE_MAX]) }, [values.minPrice, values.maxPrice])

  const commitRange = ([min, max]: number[]) => onChange({ minPrice: min <= 0 ? null : min, maxPrice: max >= PRICE_MAX ? null : max })

  return (
    <Box>
      <FilterSection title="Availability">
        <FormControlLabel label="On Sale only" control={<Switch checked={values.onSale} onChange={(e) => onChange({ onSale: e.target.checked })} />} sx={{ display: 'flex' }} />
        <FormControlLabel label="In stock only" control={<Switch checked={values.inStock} onChange={(e) => onChange({ inStock: e.target.checked })} />} sx={{ display: 'flex' }} />
      </FilterSection>

      <FilterSection title="Condition">
        <ToggleButtonGroup exclusive fullWidth size="small" value={values.condition} onChange={(_, v) => onChange({ condition: v ?? '' })}
          sx={{ '& .MuiToggleButton-root': { borderRadius: 99, textTransform: 'none', fontWeight: 600, py: 0.8, border: '1px solid #B5CFE4' }, '& .Mui-selected': { bgcolor: '#0F2854 !important', color: '#fff !important' }, gap: 0.6, '& .MuiToggleButtonGroup-grouped': { borderRadius: '99px !important', border: '1px solid #B5CFE4 !important' } }}>
          <ToggleButton value="">All</ToggleButton>
          <ToggleButton value="New">New</ToggleButton>
          <ToggleButton value="Used">Used</ToggleButton>
        </ToggleButtonGroup>
      </FilterSection>

      <FilterSection title="Price range">
        <Typography variant="body2" fontWeight={700} sx={{ mb: 0.5 }}>
          {formatPrice(range[0])} – {range[1] >= PRICE_MAX ? `${formatPrice(PRICE_MAX)}+` : formatPrice(range[1])}
        </Typography>
        <Slider value={range} min={0} max={PRICE_MAX} step={PRICE_STEP} disableSwap
          onChange={(_, v) => setRange(v as [number, number])} onChangeCommitted={(_, v) => commitRange(v as number[])}
          sx={{ color: 'primary.main', mx: 0.5, width: 'calc(100% - 8px)', '& .MuiSlider-thumb': { width: 18, height: 18, bgcolor: '#fff', border: '2px solid #0F2854', boxShadow: '0 2px 8px rgba(15,40,84,.2)' }, '& .MuiSlider-rail': { opacity: 0.2 } }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mt: 1 }}>
          {pricePresets.map((p) => (
            <Pill key={p.label} label={p.label} selected={values.minPrice === p.min && values.maxPrice === p.max} onClick={() => onChange({ minPrice: p.min, maxPrice: p.max })} />
          ))}
        </Box>
      </FilterSection>

      {brands.length > 0 && (
        <FilterSection title="Brand">
          <Box sx={{ display: 'grid' }}>
            {brands.map((b) => (
              <FormControlLabel key={b.id} label={b.name} sx={{ m: 0 }}
                control={<Checkbox size="small" checked={values.brand.includes(b.slug)} onChange={() => onChange({ brand: toggle(values.brand, b.slug) })} sx={{ color: '#7FA3C7', '&.Mui-checked': { color: '#0F2854' } }} />} />
            ))}
          </Box>
        </FilterSection>
      )}

      {showLaptopFilters && (
        <>
          <FilterSection title="Processor">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
              {processors.map((p) => <Pill key={p.value} label={p.label} selected={values.processor.includes(p.value)} onClick={() => onChange({ processor: toggle(values.processor, p.value) })} />)}
            </Box>
          </FilterSection>

          <FilterSection title="Generation" defaultOpen={false}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
              {generations.map((g) => <Pill key={g} label={g} selected={values.generation.includes(g)} onClick={() => onChange({ generation: toggle(values.generation, g) })} />)}
            </Box>
          </FilterSection>

          <FilterSection title="Memory (RAM)">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
              {rams.map((r) => <Pill key={r} label={r} selected={values.ram.includes(r)} onClick={() => onChange({ ram: toggle(values.ram, r) })} />)}
            </Box>
          </FilterSection>

          <FilterSection title="Storage">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
              {storages.map((s) => <Pill key={s.value} label={s.label} selected={values.storage === s.value} onClick={() => onChange({ storage: values.storage === s.value ? '' : s.value })} />)}
            </Box>
          </FilterSection>

          <FilterSection title="Screen size">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
              {screens.map((s) => <Pill key={s.value} label={s.label} selected={values.screen === s.value} onClick={() => onChange({ screen: values.screen === s.value ? '' : s.value })} />)}
            </Box>
          </FilterSection>
        </>
      )}
    </Box>
  )
}

// Active filters as removable tags (shown above the results)
export function activeFilterTags(values: FilterValues, brands: Brand[], onChange: (c: Partial<FilterValues>) => void) {
  const tags: { key: string; label: string; remove: () => void }[] = []
  if (values.onSale) tags.push({ key: 'sale', label: 'On sale', remove: () => onChange({ onSale: false }) })
  if (values.inStock) tags.push({ key: 'stock', label: 'In stock', remove: () => onChange({ inStock: false }) })
  if (values.condition) tags.push({ key: 'cond', label: values.condition, remove: () => onChange({ condition: '' }) })
  if (values.minPrice !== null || values.maxPrice !== null)
    tags.push({ key: 'price', label: `${values.minPrice ? formatPrice(values.minPrice) : 'Rs 0'} – ${values.maxPrice ? formatPrice(values.maxPrice) : 'any'}`, remove: () => onChange({ minPrice: null, maxPrice: null }) })
  values.brand.forEach((slug) => tags.push({ key: `b-${slug}`, label: brands.find((b) => b.slug === slug)?.name ?? slug, remove: () => onChange({ brand: values.brand.filter((v) => v !== slug) }) }))
  values.processor.forEach((v) => tags.push({ key: `p-${v}`, label: processors.find((p) => p.value === v)?.label ?? v, remove: () => onChange({ processor: values.processor.filter((x) => x !== v) }) }))
  values.generation.forEach((v) => tags.push({ key: `g-${v}`, label: v, remove: () => onChange({ generation: values.generation.filter((x) => x !== v) }) }))
  values.ram.forEach((v) => tags.push({ key: `r-${v}`, label: `${v} RAM`, remove: () => onChange({ ram: values.ram.filter((x) => x !== v) }) }))
  if (values.storage) tags.push({ key: 'st', label: storages.find((s) => s.value === values.storage)?.label ?? values.storage, remove: () => onChange({ storage: '' }) })
  if (values.screen) tags.push({ key: 'sc', label: `${screens.find((s) => s.value === values.screen)?.label ?? values.screen} screen`, remove: () => onChange({ screen: '' }) })
  return tags
}
