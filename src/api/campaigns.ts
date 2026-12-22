import { http } from './http'
import type { Campaign } from './types'

export const getActiveCampaigns = () => http.get<Campaign[]>('/api/campaigns/active').then((r) => r.data)

export const adminGetCampaigns = () => http.get<Campaign[]>('/api/admin/campaigns').then((r) => r.data)
export const adminSaveCampaign = (data: Partial<Campaign>) =>
  data.id ? http.put(`/api/admin/campaigns/${data.id}`, data) : http.post('/api/admin/campaigns', data)
export const adminToggleCampaign = (id: number) => http.post(`/api/admin/campaigns/${id}/toggle`)
export const adminDeleteCampaign = (id: number) => http.delete(`/api/admin/campaigns/${id}`)
