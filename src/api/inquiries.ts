import { http } from './http'
import type { Inquiry } from './types'

export const createInquiry = (data: { name: string; phone: string; message: string; productId?: number }) =>
  http.post('/api/inquiries', data)

export const adminGetInquiries = () => http.get<Inquiry[]>('/api/admin/inquiries').then((r) => r.data)
export const adminMarkInquiryRead = (id: number) => http.post(`/api/admin/inquiries/${id}/read`)
export const adminDeleteInquiry = (id: number) => http.delete(`/api/admin/inquiries/${id}`)
