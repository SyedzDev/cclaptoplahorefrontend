import { adminDeleteCategory, adminGetCategories, adminSaveCategory } from '../../api/categories'
import type { Category } from '../../api/types'
import SimpleCrudPage from '../components/SimpleCrudPage'

export default function Categories() {
  return (
    <SimpleCrudPage<Category>
      title="Categories" singular="Category" queryKey="admin-categories"
      fetchAll={adminGetCategories} save={adminSaveCategory} remove={adminDeleteCategory}
      defaults={{ name: '' }}
      fields={[{ name: 'name', label: 'Name', required: true }]}
      columns={[
        { field: 'name', headerName: 'Name', flex: 1 },
        { field: 'slug', headerName: 'Slug', flex: 1 },
      ]}
    />
  )
}
