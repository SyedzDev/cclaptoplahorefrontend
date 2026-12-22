import { yupResolver } from '@hookform/resolvers/yup'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import EditIcon from '@mui/icons-material/EditOutlined'
import {
  Box, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel,
  IconButton, Switch, TextField,
} from '@mui/material'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { errorMessage } from '../../api/http'
import { useToast } from '../../components/Toast'
import ConfirmDialog from './ConfirmDialog'
import ImageField from './ImageField'
import PageHeader from './PageHeader'

export interface FieldConfig {
  name: string
  label: string
  type?: 'text' | 'number' | 'multiline' | 'switch' | 'image'
  required?: boolean
}

interface Props<T extends { id: number }> {
  title: string
  singular: string
  queryKey: string
  fetchAll: () => Promise<T[]>
  save: (data: Partial<T>) => Promise<unknown>
  remove: (id: number) => Promise<unknown>
  fields: FieldConfig[]
  columns: GridColDef[]
  defaults: Partial<T>
}

// One page for simple lists (brands, categories, banners, shops):
// a table plus an add/edit dialog and a delete confirmation.
export default function SimpleCrudPage<T extends { id: number }>({
  title, singular, queryKey, fetchAll, save, remove, fields, columns, defaults,
}: Props<T>) {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState<Partial<T> | null>(null)
  const [deleting, setDeleting] = useState<T | null>(null)

  const { data = [], isLoading } = useQuery({ queryKey: [queryKey], queryFn: fetchAll })
  const refresh = () => queryClient.invalidateQueries({ queryKey: [queryKey] })

  const saveMutation = useMutation({
    mutationFn: save,
    onSuccess: () => { toast(`${singular} saved`); setEditing(null); refresh() },
    onError: (e) => toast(errorMessage(e), 'error'),
  })
  const deleteMutation = useMutation({
    mutationFn: remove,
    onSuccess: () => { toast(`${singular} deleted`); setDeleting(null); refresh() },
    onError: (e) => { toast(errorMessage(e), 'error'); setDeleting(null) },
  })

  // Build the Yup schema from the field list
  const schema = yup.object(
    Object.fromEntries(
      fields.filter((f) => f.required).map((f) => [f.name, yup.string().trim().required(`${f.label} is required`)]),
    ),
  )
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(schema) as never })

  const openForm = (item: Partial<T>) => { reset(item as never); setEditing(item) }

  const actionColumn: GridColDef = {
    field: 'actions', headerName: '', width: 110, sortable: false, filterable: false,
    renderCell: ({ row }) => (
      <>
        <IconButton onClick={() => openForm(row)}><EditIcon /></IconButton>
        <IconButton onClick={() => setDeleting(row)}><DeleteIcon /></IconButton>
      </>
    ),
  }

  return (
    <>
      <PageHeader title={title} action={<Button startIcon={<AddIcon />} onClick={() => openForm(defaults)}>Add {singular.toLowerCase()}</Button>} />
      <Card>
        <DataGrid rows={data} columns={[...columns, actionColumn]} loading={isLoading} autoHeight disableRowSelectionOnClick
          pageSizeOptions={[10, 25]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} sx={{ border: 0 }} />
      </Card>

      <Dialog open={!!editing} onClose={() => setEditing(null)} fullWidth maxWidth="sm">
        <DialogTitle>{editing?.id ? `Edit ${singular.toLowerCase()}` : `Add ${singular.toLowerCase()}`}</DialogTitle>
        <Box component="form" onSubmit={handleSubmit((values) => saveMutation.mutate({ ...editing, ...values } as Partial<T>))}>
          <DialogContent sx={{ display: 'grid', gap: 2, pt: '8px !important' }}>
            {fields.map((field) => {
              const error = (errors as Record<string, { message?: string }>)[field.name]
              if (field.type === 'switch')
                return (
                  <Controller key={field.name} name={field.name as never} control={control}
                    render={({ field: f }) => <FormControlLabel label={field.label} control={<Switch checked={!!f.value} onChange={(e) => f.onChange(e.target.checked)} />} />} />
                )
              if (field.type === 'image')
                return (
                  <Controller key={field.name} name={field.name as never} control={control}
                    render={({ field: f }) => <ImageField label={field.label} value={f.value as string} onChange={f.onChange} />} />
                )
              return (
                <TextField key={field.name} label={field.label} fullWidth
                  type={field.type === 'number' ? 'number' : 'text'}
                  multiline={field.type === 'multiline'} minRows={field.type === 'multiline' ? 3 : undefined}
                  {...register(field.name as never, { valueAsNumber: field.type === 'number' })}
                  error={!!error} helperText={error?.message} />
              )
            })}
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button variant="outlined" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit" disabled={saveMutation.isPending}>Save</Button>
          </DialogActions>
        </Box>
      </Dialog>

      <ConfirmDialog open={!!deleting} message={`Delete this ${singular.toLowerCase()}? This cannot be undone.`}
        onCancel={() => setDeleting(null)} onConfirm={() => deleting && deleteMutation.mutate(deleting.id)} />
    </>
  )
}
