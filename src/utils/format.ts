// "Rs 85,000"
export const formatPrice = (amount: number) => `Rs ${Math.round(amount).toLocaleString('en-US')}`

const apiBase = import.meta.env.VITE_API_URL ?? ''

// Uploaded images are returned as "/uploads/abc.jpg" - add the API address in front.
export const imageUrl = (path?: string | null) => {
  if (!path) return '/placeholder.svg'
  return path.startsWith('http') ? path : `${apiBase}${path}`
}

export const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
