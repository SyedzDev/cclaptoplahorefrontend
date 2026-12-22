import { http } from './http'
import type { Category } from './types'

export const getCategories = () => http.get<Category[]>('/api/categories').then((r) => r.data)

export const adminGetCategories = () => http.get<Category[]>('/api/admin/categories').then((r) => r.data)
export const adminSaveCategory = (data: Partial<Category>) =>
  data.id ? http.put(`/api/admin/categories/${data.id}`, data) : http.post('/api/admin/categories', data)
export const adminDeleteCategory = (id: number) => http.delete(`/api/admin/categories/${id}`)
