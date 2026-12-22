import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

// No valid token -> go to login, and come back to this page afterwards.
export default function ProtectedRoute() {
  const { isLoggedIn } = useAuth()
  const location = useLocation()
  if (!isLoggedIn) return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />
  return <Outlet />
}
