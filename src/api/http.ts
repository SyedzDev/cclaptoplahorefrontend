import axios from 'axios'

const TOKEN_KEY = 'll_admin_token'
export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export const http = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? '' })

// Attach the token to admin requests only
http.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token && config.url?.startsWith('/api/admin')) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Token rejected by the API -> log out and go to the login page
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAdminCall = error.config?.url?.startsWith('/api/admin')
    if (error.response?.status === 401 && isAdminCall) {
      tokenStorage.clear()
      localStorage.removeItem('ll_admin_session')
      if (!window.location.pathname.startsWith('/admin/login')) {
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(error)
  },
)

// Turns any API error into a readable message for toasts
export function errorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data
    if (error.response?.status === 429) return 'Too many attempts. Please wait a few minutes.'
    if (data?.message) return data.message
    if (data?.errors) return Object.values<string[]>(data.errors).flat().join(' ')
    if (!error.response) return 'Cannot reach the server.'
  }
  return 'Something went wrong.'
}
