import DashboardIcon from '@mui/icons-material/SpaceDashboardOutlined'
import InventoryIcon from '@mui/icons-material/Inventory2Outlined'
import CampaignIcon from '@mui/icons-material/LocalOfferOutlined'
import BrandIcon from '@mui/icons-material/BrandingWatermarkOutlined'
import CategoryIcon from '@mui/icons-material/CategoryOutlined'
import BannerIcon from '@mui/icons-material/ViewCarouselOutlined'
import ShopIcon from '@mui/icons-material/StorefrontOutlined'
import InboxIcon from '@mui/icons-material/MarkEmailUnreadOutlined'
import SettingsIcon from '@mui/icons-material/SettingsOutlined'
import MenuIcon from '@mui/icons-material/Menu'
import LogoutIcon from '@mui/icons-material/Logout'
import {
  AppBar, Box, Button, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText,
  Toolbar, Typography, useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Seo from '../../components/Seo'
import { useAuth } from '../auth/AuthContext'

const WIDTH = 248

const menu = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: <DashboardIcon /> },
  { label: 'Products', to: '/admin/products', icon: <InventoryIcon /> },
  { label: 'Campaigns', to: '/admin/campaigns', icon: <CampaignIcon /> },
  { label: 'Brands', to: '/admin/brands', icon: <BrandIcon /> },
  { label: 'Categories', to: '/admin/categories', icon: <CategoryIcon /> },
  { label: 'Banners', to: '/admin/banners', icon: <BannerIcon /> },
  { label: 'Shops', to: '/admin/shops', icon: <ShopIcon /> },
  { label: 'Inquiries', to: '/admin/inquiries', icon: <InboxIcon /> },
  { label: 'Settings', to: '/admin/settings', icon: <SettingsIcon /> },
]

export default function AdminLayout() {
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const [open, setOpen] = useState(false)
  const { email, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const sidebar = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight={800} sx={{ px: 1.5, py: 1.5, letterSpacing: '-0.02em' }}>
        CC Laptop
        <Typography component="span" variant="caption" display="block" color="text.secondary">
          Admin panel
        </Typography>
      </Typography>
      <List sx={{ mt: 1 }}>
        {menu.map((item) => (
          <ListItemButton
            key={item.to}
            component={NavLink}
            to={item.to}
            onClick={() => setOpen(false)}
            sx={{
              borderRadius: 2, mb: 0.5,
              '&.active': { bgcolor: 'primary.main', color: '#fff', '& .MuiListItemIcon-root': { color: '#fff' } },
              '&.active:hover': { bgcolor: 'primary.main' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F2F8FC' }}>
      <Seo title="Admin" noIndex />
      <Drawer
        variant={isDesktop ? 'permanent' : 'temporary'}
        open={isDesktop || open}
        onClose={() => setOpen(false)}
        sx={{ width: WIDTH, '& .MuiDrawer-paper': { width: WIDTH, borderRight: '1px solid #D6E5F1' } }}
      >
        {sidebar}
      </Drawer>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #D6E5F1' }}>
          <Toolbar sx={{ gap: 1 }}>
            {!isDesktop && (
              <IconButton onClick={() => setOpen(true)} edge="start"><MenuIcon /></IconButton>
            )}
            <Box sx={{ flex: 1 }} />
            <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
              {email}
            </Typography>
            <Button size="small" variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout}>
              Logout
            </Button>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: { xs: 2, md: 4 } }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Outlet />
          </LocalizationProvider>
        </Box>
      </Box>
    </Box>
  )
}
