import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import MarkReadIcon from '@mui/icons-material/DoneAll'
import { Box, Button, Card, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useState } from 'react'
import { adminDeleteInquiry, adminGetInquiries, adminMarkInquiryRead } from '../../api/inquiries'
import { errorMessage } from '../../api/http'
import type { Inquiry } from '../../api/types'
import { useToast } from '../../components/Toast'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'

export default function Inquiries() {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [viewing, setViewing] = useState<Inquiry | null>(null)
  const [deleting, setDeleting] = useState<Inquiry | null>(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['admin-inquiries'], queryFn: adminGetInquiries })
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-inquiries'] })
    queryClient.invalidateQueries({ queryKey: ['admin-stats'] })
  }

  const readMutation = useMutation({
    mutationFn: adminMarkInquiryRead,
    onSuccess: () => { toast('Marked as read'); refresh() },
    onError: (e) => toast(errorMessage(e), 'error'),
  })
  const deleteMutation = useMutation({
    mutationFn: adminDeleteInquiry,
    onSuccess: () => { toast('Inquiry deleted'); setDeleting(null); refresh() },
    onError: (e) => { toast(errorMessage(e), 'error'); setDeleting(null) },
  })

  // Opening an unread message marks it as read
  const open = (inquiry: Inquiry) => {
    setViewing(inquiry)
    if (!inquiry.isRead) readMutation.mutate(inquiry.id)
  }

  const columns: GridColDef<Inquiry>[] = [
    { field: 'isRead', headerName: '', width: 90, renderCell: ({ value }) => (value ? null : <Chip size="small" color="primary" label="New" />) },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    { field: 'message', headerName: 'Message', flex: 1, minWidth: 220 },
    { field: 'productTitle', headerName: 'Product', width: 200 },
    { field: 'createdAt', headerName: 'Date', width: 160, valueFormatter: (v: string) => dayjs(v).format('DD MMM YYYY HH:mm') },
    {
      field: 'actions', headerName: '', width: 110, sortable: false,
      renderCell: ({ row }) => (
        <>
          {!row.isRead && <IconButton title="Mark as read" onClick={(e) => { e.stopPropagation(); readMutation.mutate(row.id) }}><MarkReadIcon /></IconButton>}
          <IconButton onClick={(e) => { e.stopPropagation(); setDeleting(row) }}><DeleteIcon /></IconButton>
        </>
      ),
    },
  ]

  return (
    <>
      <PageHeader title="Inquiries" subtitle="Messages from the contact form" />
      <Card>
        <DataGrid rows={data} columns={columns} loading={isLoading} autoHeight disableRowSelectionOnClick onRowClick={({ row }) => open(row)}
          pageSizeOptions={[10, 25]} sx={{ border: 0, '& .MuiDataGrid-row': { cursor: 'pointer' } }} />
      </Card>

      <Dialog open={!!viewing} onClose={() => setViewing(null)} fullWidth maxWidth="sm">
        <DialogTitle>{viewing?.name}</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" variant="body2">{viewing?.phone} · {viewing && dayjs(viewing.createdAt).format('DD MMM YYYY HH:mm')}</Typography>
          {viewing?.productTitle && <Typography variant="body2" sx={{ mt: 1 }}>About: <b>{viewing.productTitle}</b></Typography>}
          <Box sx={{ mt: 2, p: 2, bgcolor: '#F2F8FC', borderRadius: 2, whiteSpace: 'pre-wrap' }}>{viewing?.message}</Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button variant="outlined" component="a" href={`tel:${viewing?.phone}`}>Call</Button>
          <Button onClick={() => setViewing(null)}>Close</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog open={!!deleting} message="Delete this inquiry?" onCancel={() => setDeleting(null)} onConfirm={() => deleting && deleteMutation.mutate(deleting.id)} />
    </>
  )
}
