import { http } from './http'
import type { Settings } from './types'

export const getSettings = () => http.get<Settings>('/api/settings').then((r) => r.data)
export const adminSaveSettings = (data: Settings) => http.put<Settings>('/api/admin/settings', data).then((r) => r.data)
