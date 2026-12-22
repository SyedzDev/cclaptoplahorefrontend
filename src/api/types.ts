export interface ProductImage { id: number; imageUrl: string }

export interface Product {
  id: number
  title: string
  slug: string
  categoryId: number
  categoryName: string
  categorySlug: string
  brandId: number | null
  brandName: string | null
  condition: 'New' | 'Used'
  price: number
  discountPercent: number
  saleStartDate: string | null
  saleEndDate: string | null
  finalPrice: number
  savedAmount: number
  effectiveDiscountPercent: number
  isOnSale: boolean
  saleEndsAt: string | null
  saleTitle: string | null
  processor: string | null
  generation: string | null
  ram: string | null
  storage: string | null
  screen: string | null
  gpu: string | null
  battery: string | null
  warranty: string | null
  description: string | null
  inStock: boolean
  isFeatured: boolean
  seoTitle: string | null
  seoDescription: string | null
  createdAt: string
  images: ProductImage[]
}

// What the admin form sends
export interface ProductForm {
  title: string
  slug: string
  categoryId: number | ''
  brandId: number | ''
  condition: 'New' | 'Used'
  price: number
  discountPercent: number
  saleStartDate: string | null
  saleEndDate: string | null
  processor: string
  generation: string
  ram: string
  storage: string
  screen: string
  gpu: string
  battery: string
  warranty: string
  description: string
  inStock: boolean
  isFeatured: boolean
  seoTitle: string
  seoDescription: string
}

export interface ProductQuery {
  brand?: string
  category?: string
  group?: 'laptops' | 'accessories'
  minPrice?: number
  maxPrice?: number
  ram?: string
  generation?: string
  processor?: string
  storage?: string
  screen?: string
  inStock?: boolean
  condition?: string
  onSale?: boolean
  featured?: boolean
  search?: string
  sort?: string
  page?: number
  pageSize?: number
}

export interface Paged<T> { items: T[]; totalCount: number; page: number; pageSize: number; totalPages: number }

export interface Brand { id: number; name: string; slug: string; logoUrl: string | null }
export interface Category { id: number; name: string; slug: string }
export interface Banner { id: number; title: string; subtitle: string | null; imageUrl: string; link: string | null; sortOrder: number; isActive: boolean }
export interface Shop { id: number; name: string; address: string; phone: string; mapUrl: string | null }

export interface Campaign {
  id: number
  title: string
  discountPercent: number
  appliesTo: 'All' | 'Brand' | 'Category'
  brandId: number | null
  brandName: string | null
  categoryId: number | null
  categoryName: string | null
  startDate: string
  endDate: string
  bannerImageUrl: string | null
  isActive: boolean
}

export interface Settings {
  phone: string
  whatsAppNumber: string
  facebookUrl: string | null
  instagramUrl: string | null
  tikTokUrl: string | null
  aboutText: string | null
}

export interface Inquiry {
  id: number
  name: string
  phone: string
  message: string
  productId: number | null
  productTitle: string | null
  isRead: boolean
  createdAt: string
}

export interface DashboardStats {
  totalProducts: number
  outOfStock: number
  productsOnSale: number
  newInquiries: number
  activeCampaign: string | null
}

export interface LoginResponse { token: string; expiresAt: string; email: string }
