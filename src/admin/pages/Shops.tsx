import { adminDeleteShop, adminGetShops, adminSaveShop } from '../../api/shops'
import type { Shop } from '../../api/types'
import SimpleCrudPage from '../components/SimpleCrudPage'

export default function Shops() {
  return (
    <SimpleCrudPage<Shop>
      title="Shops" singular="Shop" queryKey="admin-shops"
      fetchAll={adminGetShops} save={adminSaveShop} remove={adminDeleteShop}
      defaults={{ name: '', address: '', phone: '', mapUrl: '' }}
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'address', label: 'Address', type: 'multiline', required: true },
        { name: 'phone', label: 'Phone', required: true },
        { name: 'mapUrl', label: 'Google Maps embed URL' },
      ]}
      columns={[
        { field: 'name', headerName: 'Name', flex: 1 },
        { field: 'address', headerName: 'Address', flex: 2 },
        { field: 'phone', headerName: 'Phone', width: 160 },
      ]}
    />
  )
}
