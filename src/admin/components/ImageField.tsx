import { Box, Button, CircularProgress, Typography } from '@mui/material'
import { useState } from 'react'
import { adminUploadFile } from '../../api/products'
import { errorMessage } from '../../api/http'
import { useToast } from '../../components/Toast'
import { imageUrl } from '../../utils/format'

interface Props { label: string; value: string | null | undefined; onChange: (url: string) => void }

// Upload one image and keep its url (used for brand logos, banners...)
export default function ImageField({ label, value, onChange }: Props) {
  const toast = useToast()
  const [uploading, setUploading] = useState(false)

  const handleFile = async (file?: File) => {
    if (!file) return
    setUploading(true)
    try {
      onChange(await adminUploadFile(file))
    } catch (error) {
      toast(errorMessage(error), 'error')
    } finally {
      setUploading(false)
    }
  }

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {value && <Box component="img" src={imageUrl(value)} sx={{ height: 56, maxWidth: 120, objectFit: 'contain', border: '1px solid #D6E5F1', borderRadius: 2, p: 0.5 }} />}
        <Button component="label" variant="outlined" size="small" disabled={uploading}>
          {uploading ? <CircularProgress size={16} color="inherit" /> : value ? 'Change image' : 'Upload image'}
          <input hidden type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])} />
        </Button>
      </Box>
    </Box>
  )
}
