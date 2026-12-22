import { http } from './http'
import type { Brand } from './types'

export const getBrands = () => http.get<Brand[]>('/api/brands').then((r) => r.data)

export const adminGetBrands = () => http.get<Brand[]>('/api/admin/brands').then((r) => r.data)
export const adminSaveBrand = (data: Partial<Brand>) =>
  data.id ? http.put(`/api/admin/brands/${data.id}`, data) : http.post('/api/admin/brands', data)
export const adminDeleteBrand = (id: number) => http.delete(`/api/admin/brands/${id}`)
