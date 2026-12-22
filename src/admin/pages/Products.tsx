import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import EditIcon from '@mui/icons-material/EditOutlined'
import { Box, Button, Card, Chip, FormControlLabel, IconButton, InputAdornment, Switch, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminBulkDiscount, adminDeleteProduct, adminGetProducts } from '../../api/products'
import { errorMessage } from '../../api/http'
import type { Product } from '../../api/types'
import { useToast } from '../../components/Toast'
import { formatPrice } from '../../utils/format'
import BulkDiscountDialog from '../components/BulkDiscountDialog'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'

export default function Products() {
  const navigate = useNavigate()
  const toast = useToast()
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [onlyOnSale, setOnlyOnSale] = useState(false)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [bulkOpen, setBulkOpen] = useState(false)
  const [deleting, setDeleting] = useState<Product | null>(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['admin-products'], queryFn: adminGetProducts })
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['admin-products'] })

  const rows = useMemo(
    () => data.filter((p) => (!onlyOnSale || p.isOnSale) && `${p.title} ${p.brandName ?? ''}`.toLowerCase().includes(search.toLowerCase())),
    [data, search, onlyOnSale],
  )

  const deleteMutation = useMutation({
    mutationFn: adminDeleteProduct,
    onSuccess: () => { toast('Product deleted'); setDeleting(null); refresh() },
    onError: (e) => { toast(errorMessage(e), 'error'); setDeleting(null) },
  })
  const bulkMutation = useMutation({
    mutationFn: adminBulkDiscount,
    onSuccess: () => { toast('Discount updated'); setBulkOpen(false); setSelectedIds([]); refresh() },
    onError: (e) => toast(errorMessage(e), 'error'),
  })

  const columns: GridColDef<Product>[] = [
    { field: 'title', headerName: 'Title', flex: 2, minWidth: 220 },
    { field: 'brandName', headerName: 'Brand', width: 110 },
    { field: 'condition', headerName: 'Condition', width: 100 },
    { field: 'price', headerName: 'Price', width: 120, valueFormatter: (value: number) => formatPrice(value) },
    {
      field: 'effectiveDiscountPercent', headerName: 'Discount', width: 110,
      renderCell: ({ value }) => (value > 0 ? <Chip size="small" color="primary" label={`-${value}%`} /> : '—'),
    },
    { field: 'finalPrice', headerName: 'Final price', width: 130, valueFormatter: (value: number) => formatPrice(value) },
    { field: 'inStock', headerName: 'Stock', width: 110, renderCell: ({ value }) => <Chip size="small" variant="outlined" label={value ? 'In stock' : 'Out'} /> },
    {
      field: 'actions', headerName: '', width: 110, sortable: false, filterable: false,
      renderCell: ({ row }) => (
        <>
          <IconButton onClick={() => navigate(`/admin/products/${row.id}/edit`)}><EditIcon /></IconButton>
          <IconButton onClick={() => setDeleting(row)}><DeleteIcon /></IconButton>
        </>
      ),
    },
  ]

  return (
    <>
      <PageHeader title="Products" action={<Button startIcon={<AddIcon />} onClick={() => navigate('/admin/products/new')}>Add product</Button>} />
      <Card>
        <Box sx={{ p: 2, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} sx={{ minWidth: 260 }}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
          <FormControlLabel label="On sale only" control={<Switch checked={onlyOnSale} onChange={(e) => setOnlyOnSale(e.target.checked)} />} />
          <Box sx={{ flex: 1 }} />
          <Button variant="outlined" disabled={selectedIds.length === 0} onClick={() => setBulkOpen(true)}>
            Bulk discount ({selectedIds.length})
          </Button>
        </Box>
        <DataGrid rows={rows} columns={columns} loading={isLoading} autoHeight checkboxSelection disableRowSelectionOnClick
          onRowSelectionModelChange={(model) => setSelectedIds(Array.from(model.ids) as number[])}
          pageSizeOptions={[10, 25, 50]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} sx={{ border: 0 }} />
      </Card>

      <BulkDiscountDialog open={bulkOpen} count={selectedIds.length} onClose={() => setBulkOpen(false)}
        onApply={(values) => bulkMutation.mutate({ productIds: selectedIds, ...values })} />
      <ConfirmDialog open={!!deleting} message={`Delete "${deleting?.title}"? This cannot be undone.`}
        onCancel={() => setDeleting(null)} onConfirm={() => deleting && deleteMutation.mutate(deleting.id)} />
    </>
  )
}
