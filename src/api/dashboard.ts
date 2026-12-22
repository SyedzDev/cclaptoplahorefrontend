import { http } from './http'
import type { DashboardStats } from './types'

export const adminGetStats = () => http.get<DashboardStats>('/api/admin/dashboard/stats').then((r) => r.data)
