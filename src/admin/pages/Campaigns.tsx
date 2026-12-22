import { yupResolver } from '@hookform/resolvers/yup'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import EditIcon from '@mui/icons-material/EditOutlined'
import {
  Box, Button, Card, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel,
  IconButton, MenuItem, Switch, TextField,
} from '@mui/material'
import { DateTimePicker } from '@mui/x-date-pickers'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useState } from 'react'
import { Controller, useForm, type Resolver } from 'react-hook-form'
import * as yup from 'yup'
import { getBrands } from '../../api/brands'
import { adminDeleteCampaign, adminGetCampaigns, adminSaveCampaign, adminToggleCampaign } from '../../api/campaigns'
import { getCategories } from '../../api/categories'
import { errorMessage } from '../../api/http'
import type { Campaign } from '../../api/types'
import { useToast } from '../../components/Toast'
import ConfirmDialog from '../components/ConfirmDialog'
import ImageField from '../components/ImageField'
import PageHeader from '../components/PageHeader'

const schema = yup.object({
  title: yup.string().trim().required('Title is required'),
  discountPercent: yup.number().typeError('Enter 1 to 90').min(1, 'Minimum 1').max(90, 'Maximum 90').required(),
  appliesTo: yup.string().required(),
  brandId: yup.number().nullable().when('appliesTo', { is: 'Brand', then: (s) => s.required('Choose a brand') }),
  categoryId: yup.number().nullable().when('appliesTo', { is: 'Category', then: (s) => s.required('Choose a category') }),
  startDate: yup.string().required('Start date is required'),
  endDate: yup.string().required('End date is required').test('after', 'End must be after start', function (end) {
    return !end || !this.parent.startDate || dayjs(end).isAfter(dayjs(this.parent.startDate))
  }),
})

const emptyCampaign = (): Partial<Campaign> => ({
  title: '', discountPercent: 10, appliesTo: 'All', brandId: null, categoryId: null,
  startDate: dayjs().toISOString(), endDate: dayjs().add(7, 'day').toISOString(), bannerImageUrl: '', isActive: true,
})

export default function Campaigns() {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState<Partial<Campaign> | null>(null)
  const [deleting, setDeleting] = useState<Campaign | null>(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['admin-campaigns'], queryFn: adminGetCampaigns })
  const { data: brands = [] } = useQuery({ queryKey: ['brands'], queryFn: getBrands })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['admin-campaigns'] })

  const { control, register, handleSubmit, reset, watch, formState: { errors } } = useForm<Campaign>({
    resolver: yupResolver(schema) as unknown as Resolver<Campaign>,
  })
  const appliesTo = watch('appliesTo')

  const saveMutation = useMutation({
    mutationFn: adminSaveCampaign,
    onSuccess: () => { toast('Campaign saved'); setEditing(null); refresh() },
    onError: (e) => toast(errorMessage(e), 'error'),
  })
  const toggleMutation = useMutation({
    mutationFn: adminToggleCampaign,
    onSuccess: () => { toast('Campaign updated'); refresh() },
    onError: (e) => toast(errorMessage(e), 'error'),
  })
  const deleteMutation = useMutation({
    mutationFn: adminDeleteCampaign,
    onSuccess: () => { toast('Campaign deleted'); setDeleting(null); refresh() },
    onError: (e) => { toast(errorMessage(e), 'error'); setDeleting(null) },
  })

  const openForm = (campaign: Partial<Campaign>) => { reset(campaign as Campaign); setEditing(campaign) }
  const fmt = (v: string) => dayjs(v).format('DD MMM YYYY HH:mm')

  const columns: GridColDef<Campaign>[] = [
    { field: 'title', headerName: 'Title', flex: 2, minWidth: 220 },
    { field: 'discountPercent', headerName: 'Discount', width: 100, valueFormatter: (v: number) => `${v}%` },
    {
      field: 'appliesTo', headerName: 'Applies to', width: 160,
      valueGetter: (_v, row) => (row.appliesTo === 'Brand' ? row.brandName : row.appliesTo === 'Category' ? row.categoryName : 'All products'),
    },
    { field: 'startDate', headerName: 'Starts', width: 160, valueFormatter: fmt },
    { field: 'endDate', headerName: 'Ends', width: 160, valueFormatter: fmt },
    {
      field: 'isActive', headerName: 'Active', width: 100, sortable: false,
      renderCell: ({ row }) => <Switch checked={row.isActive} onChange={() => toggleMutation.mutate(row.id)} />,
    },
    {
      field: 'status', headerName: 'Status', width: 110,
      valueGetter: (_v, row) => {
        const now = dayjs()
        if (!row.isActive) return 'Off'
        if (now.isBefore(row.startDate)) return 'Scheduled'
        return now.isAfter(row.endDate) ? 'Ended' : 'Running'
      },
      renderCell: ({ value }) => <Chip size="small" color={value === 'Running' ? 'primary' : 'default'} label={value} />,
    },
    {
      field: 'actions', headerName: '', width: 110, sortable: false,
      renderCell: ({ row }) => (<><IconButton onClick={() => openForm(row)}><EditIcon /></IconButton><IconButton onClick={() => setDeleting(row)}><DeleteIcon /></IconButton></>),
    },
  ]

  return (
    <>
      <PageHeader title="Campaigns" subtitle="Store-wide sales. The higher of product discount and campaign discount is used." action={<Button startIcon={<AddIcon />} onClick={() => openForm(emptyCampaign())}>Add campaign</Button>} />
      <Card><DataGrid rows={data} columns={columns} loading={isLoading} autoHeight disableRowSelectionOnClick pageSizeOptions={[10, 25]} sx={{ border: 0 }} /></Card>

      <Dialog open={!!editing} onClose={() => setEditing(null)} fullWidth maxWidth="sm">
        <DialogTitle>{editing?.id ? 'Edit campaign' : 'Add campaign'}</DialogTitle>
        <Box component="form" onSubmit={handleSubmit((values) => saveMutation.mutate({ ...values, id: editing?.id }))}>
          <DialogContent sx={{ display: 'grid', gap: 2, pt: '8px !important' }}>
            <TextField label="Title (e.g. 11.11 Mega Sale)" {...register('title')} error={!!errors.title} helperText={errors.title?.message} />
            <TextField label="Discount %" type="number" {...register('discountPercent')} error={!!errors.discountPercent} helperText={errors.discountPercent?.message} />
            <Controller name="appliesTo" control={control} render={({ field }) => (
              <TextField select label="Applies to" {...field}>
                <MenuItem value="All">All products</MenuItem><MenuItem value="Brand">One brand</MenuItem><MenuItem value="Category">One category</MenuItem>
              </TextField>
            )} />
            {appliesTo === 'Brand' && (
              <Controller name="brandId" control={control} render={({ field }) => (
                <TextField select label="Brand" {...field} value={field.value ?? ''} error={!!errors.brandId} helperText={errors.brandId?.message}>
                  {brands.map((b) => <MenuItem key={b.id} value={b.id}>{b.name}</MenuItem>)}
                </TextField>
              )} />
            )}
            {appliesTo === 'Category' && (
              <Controller name="categoryId" control={control} render={({ field }) => (
                <TextField select label="Category" {...field} value={field.value ?? ''} error={!!errors.categoryId} helperText={errors.categoryId?.message}>
                  {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
                </TextField>
              )} />
            )}
            <Controller name="startDate" control={control} render={({ field }) => (
              <DateTimePicker label="Start" value={field.value ? dayjs(field.value) : null} onChange={(v) => field.onChange(v ? v.toISOString() : '')}
                slotProps={{ textField: { error: !!errors.startDate, helperText: errors.startDate?.message } }} />
            )} />
            <Controller name="endDate" control={control} render={({ field }) => (
              <DateTimePicker label="End" value={field.value ? dayjs(field.value) : null} onChange={(v) => field.onChange(v ? v.toISOString() : '')}
                slotProps={{ textField: { error: !!errors.endDate, helperText: errors.endDate?.message } }} />
            )} />
            <Controller name="bannerImageUrl" control={control} render={({ field }) => <ImageField label="Banner image (optional)" value={field.value} onChange={field.onChange} />} />
            <Controller name="isActive" control={control} render={({ field }) => (
              <FormControlLabel label="Active" control={<Switch checked={!!field.value} onChange={(e) => field.onChange(e.target.checked)} />} />
            )} />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button variant="outlined" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit" disabled={saveMutation.isPending}>Save</Button>
          </DialogActions>
        </Box>
      </Dialog>

      <ConfirmDialog open={!!deleting} message={`Delete campaign "${deleting?.title}"?`} onCancel={() => setDeleting(null)} onConfirm={() => deleting && deleteMutation.mutate(deleting.id)} />
    </>
  )
}
