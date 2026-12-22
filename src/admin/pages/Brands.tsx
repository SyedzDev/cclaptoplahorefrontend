import { Avatar } from '@mui/material'
import { adminDeleteBrand, adminGetBrands, adminSaveBrand } from '../../api/brands'
import type { Brand } from '../../api/types'
import { imageUrl } from '../../utils/format'
import SimpleCrudPage from '../components/SimpleCrudPage'

export default function Brands() {
  return (
    <SimpleCrudPage<Brand>
      title="Brands" singular="Brand" queryKey="admin-brands"
      fetchAll={adminGetBrands} save={adminSaveBrand} remove={adminDeleteBrand}
      defaults={{ name: '', logoUrl: '' }}
      fields={[{ name: 'name', label: 'Name', required: true }, { name: 'logoUrl', label: 'Logo', type: 'image' }]}
      columns={[
        { field: 'logoUrl', headerName: 'Logo', width: 90, sortable: false, renderCell: ({ value }) => value && <Avatar variant="rounded" src={imageUrl(value)} /> },
        { field: 'name', headerName: 'Name', flex: 1 },
        { field: 'slug', headerName: 'Slug', flex: 1 },
      ]}
    />
  )
}
