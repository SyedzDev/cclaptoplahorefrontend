import { http } from './http'
import type { Banner } from './types'

export const getBanners = () => http.get<Banner[]>('/api/banners').then((r) => r.data)

export const adminGetBanners = () => http.get<Banner[]>('/api/admin/banners').then((r) => r.data)
export const adminSaveBanner = (data: Partial<Banner>) =>
  data.id ? http.put(`/api/admin/banners/${data.id}`, data) : http.post('/api/admin/banners', data)
export const adminDeleteBanner = (id: number) => http.delete(`/api/admin/banners/${id}`)
