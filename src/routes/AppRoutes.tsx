import { Box, CircularProgress } from '@mui/material'
import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../admin/auth/ProtectedRoute'
import PublicLayout from '../website/layout/PublicLayout'
import About from '../website/pages/About'
import Contact from '../website/pages/Contact'
import Home from '../website/pages/Home'
import ProductDetail from '../website/pages/ProductDetail'
import ProductListPage from '../website/pages/ProductListPage'
import Sale from '../website/pages/Sale'

// Admin pages are lazy loaded, so the public website never downloads admin code.
const AdminLayout = lazy(() => import('../admin/layout/AdminLayout'))
const Login = lazy(() => import('../admin/pages/Login'))
const Dashboard = lazy(() => import('../admin/pages/Dashboard'))
const Products = lazy(() => import('../admin/pages/Products'))
const ProductFormPage = lazy(() => import('../admin/pages/ProductFormPage'))
const Campaigns = lazy(() => import('../admin/pages/Campaigns'))
const Brands = lazy(() => import('../admin/pages/Brands'))
const Categories = lazy(() => import('../admin/pages/Categories'))
const Banners = lazy(() => import('../admin/pages/Banners'))
const Shops = lazy(() => import('../admin/pages/Shops'))
const Inquiries = lazy(() => import('../admin/pages/Inquiries'))
const Settings = lazy(() => import('../admin/pages/Settings'))

const Fallback = (
  <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '60vh' }}>
    <CircularProgress color="inherit" size={28} />
  </Box>
)

export default function AppRoutes() {
  return (
    <Suspense fallback={Fallback}>
      <Routes>
        {/* Public website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/laptops" element={<ProductListPage group="laptops" />} />
          <Route path="/laptops/:slug" element={<ProductDetail />} />
          <Route path="/lahore-laptops-used" element={<Navigate to="/laptops?condition=Used" replace />} />
          <Route path="/accessories" element={<ProductListPage group="accessories" />} />
          <Route path="/accessories/:slug" element={<ProductDetail />} />
          <Route path="/sale" element={<Sale />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>

        {/* Admin panel */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/products" element={<Products />} />
            <Route path="/admin/products/new" element={<ProductFormPage />} />
            <Route path="/admin/products/:id/edit" element={<ProductFormPage />} />
            <Route path="/admin/campaigns" element={<Campaigns />} />
            <Route path="/admin/brands" element={<Brands />} />
            <Route path="/admin/categories" element={<Categories />} />
            <Route path="/admin/banners" element={<Banners />} />
            <Route path="/admin/shops" element={<Shops />} />
            <Route path="/admin/inquiries" element={<Inquiries />} />
            <Route path="/admin/settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}
