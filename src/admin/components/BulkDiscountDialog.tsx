import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField } from '@mui/material'
import { DateTimePicker } from '@mui/x-date-pickers'
import dayjs, { type Dayjs } from 'dayjs'
import { useState } from 'react'

export interface BulkDiscountValues { discountPercent: number; saleStartDate: string | null; saleEndDate: string | null }

interface Props {
  open: boolean
  count: number
  onClose: () => void
  onApply: (values: BulkDiscountValues) => void
}

// Apply a discount (or remove it with 0) on all selected products.
export default function BulkDiscountDialog({ open, count, onClose, onApply }: Props) {
  const [percent, setPercent] = useState('10')
  const [start, setStart] = useState<Dayjs | null>(null)
  const [end, setEnd] = useState<Dayjs | null>(null)

  const value = Number(percent)
  const valueError = Number.isNaN(value) || value < 0 || value > 90
  const dateError = !!start && !!end && !end.isAfter(start)

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Bulk discount</DialogTitle>
      <DialogContent sx={{ display: 'grid', gap: 2, pt: '8px !important' }}>
        <DialogContentText>Applies to {count} selected product{count === 1 ? '' : 's'}. Enter 0 to remove the discount.</DialogContentText>
        <TextField label="Discount %" type="number" value={percent} onChange={(e) => setPercent(e.target.value)}
          error={valueError} helperText={valueError ? 'Must be between 0 and 90' : ' '} />
        <DateTimePicker label="Sale start (optional)" value={start} onChange={setStart} slotProps={{ field: { clearable: true } }} />
        <DateTimePicker label="Sale end (optional)" value={end} onChange={setEnd} slotProps={{ field: { clearable: true }, textField: { error: dateError, helperText: dateError ? 'End must be after start' : '' } }} />
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button variant="outlined" onClick={onClose}>Cancel</Button>
        <Button disabled={valueError || dateError}
          onClick={() => onApply({ discountPercent: value, saleStartDate: start ? dayjs(start).toISOString() : null, saleEndDate: end ? dayjs(end).toISOString() : null })}>
          {value === 0 ? 'Remove discount' : 'Apply discount'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
