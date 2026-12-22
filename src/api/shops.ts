import { http } from './http'
import type { Shop } from './types'

export const getShops = () => http.get<Shop[]>('/api/shops').then((r) => r.data)

export const adminGetShops = () => http.get<Shop[]>('/api/admin/shops').then((r) => r.data)
export const adminSaveShop = (data: Partial<Shop>) =>
  data.id ? http.put(`/api/admin/shops/${data.id}`, data) : http.post('/api/admin/shops', data)
export const adminDeleteShop = (id: number) => http.delete(`/api/admin/shops/${id}`)
