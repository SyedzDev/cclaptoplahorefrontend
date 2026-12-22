import { http } from './http'
import type { LoginResponse } from './types'

export const login = (email: string, password: string) =>
  http.post<LoginResponse>('/api/auth/login', { email, password }).then((r) => r.data)
