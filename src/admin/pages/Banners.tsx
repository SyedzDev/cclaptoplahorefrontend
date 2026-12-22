import { Avatar, Chip } from '@mui/material'
import { adminDeleteBanner, adminGetBanners, adminSaveBanner } from '../../api/banners'
import type { Banner } from '../../api/types'
import { imageUrl } from '../../utils/format'
import SimpleCrudPage from '../components/SimpleCrudPage'

export default function Banners() {
  return (
    <SimpleCrudPage<Banner>
      title="Banners" singular="Banner" queryKey="admin-banners"
      fetchAll={adminGetBanners} save={adminSaveBanner} remove={adminDeleteBanner}
      defaults={{ title: '', subtitle: '', imageUrl: '', link: '', sortOrder: 0, isActive: true }}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'subtitle', label: 'Subtitle' },
        { name: 'imageUrl', label: 'Image', type: 'image', required: true },
        { name: 'link', label: 'Link (e.g. /sale)' },
        { name: 'sortOrder', label: 'Sort order', type: 'number' },
        { name: 'isActive', label: 'Active', type: 'switch' },
      ]}
      columns={[
        { field: 'imageUrl', headerName: 'Image', width: 90, sortable: false, renderCell: ({ value }) => <Avatar variant="rounded" src={imageUrl(value)} /> },
        { field: 'title', headerName: 'Title', flex: 1 },
        { field: 'sortOrder', headerName: 'Order', width: 90 },
        { field: 'isActive', headerName: 'Status', width: 110, renderCell: ({ value }) => <Chip size="small" label={value ? 'Active' : 'Hidden'} /> },
      ]}
    />
  )
}
