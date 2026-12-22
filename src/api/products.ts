import { http } from './http'
import type { Paged, Product, ProductForm, ProductQuery } from './types'

// ----- public -----
export const getProducts = (query: ProductQuery) =>
  http.get<Paged<Product>>('/api/products', { params: query }).then((r) => r.data)

export const getProduct = (slug: string) =>
  http.get<Product>(`/api/products/${slug}`).then((r) => r.data)

export const getRelatedProducts = (slug: string) =>
  http.get<Product[]>(`/api/products/${slug}/related`).then((r) => r.data)

// ----- admin -----
// Empty form strings become null so the API stores nothing instead of "".
const toRequest = (form: ProductForm) => ({
  ...form,
  brandId: form.brandId === '' ? null : form.brandId,
  slug: form.slug || null,
})

export const adminGetProducts = () => http.get<Product[]>('/api/admin/products').then((r) => r.data)
export const adminGetProduct = (id: number) => http.get<Product>(`/api/admin/products/${id}`).then((r) => r.data)
export const adminCreateProduct = (form: ProductForm) =>
  http.post<Product>('/api/admin/products', toRequest(form)).then((r) => r.data)
export const adminUpdateProduct = (id: number, form: ProductForm) =>
  http.put<Product>(`/api/admin/products/${id}`, toRequest(form)).then((r) => r.data)
export const adminDeleteProduct = (id: number) => http.delete(`/api/admin/products/${id}`)

export const adminBulkDiscount = (data: {
  productIds: number[]
  discountPercent: number
  saleStartDate: string | null
  saleEndDate: string | null
}) => http.post('/api/admin/products/bulk-discount', data).then((r) => r.data)

export const adminUploadImages = (id: number, files: File[]) => {
  const body = new FormData()
  files.forEach((file) => body.append('files', file))
  return http.post<Product>(`/api/admin/products/${id}/images`, body).then((r) => r.data)
}
export const adminDeleteImage = (productId: number, imageId: number) =>
  http.delete(`/api/admin/products/${productId}/images/${imageId}`)

// Used by brand logo / banner image fields
export const adminUploadFile = (file: File) => {
  const body = new FormData()
  body.append('file', file)
  return http.post<{ url: string }>('/api/admin/uploads', body).then((r) => r.data.url)
}
