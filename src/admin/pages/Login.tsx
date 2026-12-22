import { yupResolver } from '@hookform/resolvers/yup'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { Alert, Box, Button, Card, CircularProgress, IconButton, InputAdornment, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation } from 'react-router-dom'
import * as yup from 'yup'
import { errorMessage } from '../../api/http'
import Seo from '../../components/Seo'
import { useAuth } from '../auth/AuthContext'

const schema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
})

export default function Login() {
  const { isLoggedIn, login } = useAuth()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) })

  // Already logged in -> go back to the page that was requested (or the dashboard)
  const returnTo = (location.state as { from?: string })?.from ?? '/admin/dashboard'
  if (isLoggedIn) return <Navigate to={returnTo} replace />

  const onSubmit = async (data: { email: string; password: string }) => {
    setError('')
    try {
      await login(data.email, data.password)
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2, background: 'linear-gradient(180deg,#F2F8FC,#fff)' }}>
      <Seo title="Admin login" noIndex />
      <Card sx={{ width: '100%', maxWidth: 400, p: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Box sx={{ width: 52, height: 52, borderRadius: 3, bgcolor: 'primary.main', color: '#fff', display: 'grid', placeItems: 'center', mx: 'auto', mb: 1.5, fontWeight: 800, fontSize: 20 }}>
            CC
          </Box>
          <Typography variant="h5">CC Laptop</Typography>
          <Typography color="text.secondary" variant="body2">Sign in to the admin panel</Typography>
        </Box>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'grid', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Email" type="email" autoComplete="username" fullWidth {...register('email')} error={!!errors.email} helperText={errors.email?.message} />
          <TextField
            label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" fullWidth
            {...register('password')} error={!!errors.password} helperText={errors.password?.message}
            slotProps={{ input: { endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword((s) => !s)} edge="end" aria-label="Show or hide password">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ) } }}
          />
          <Button type="submit" size="large" disabled={isSubmitting}>
            {isSubmitting ? <CircularProgress size={22} color="inherit" /> : 'Login'}
          </Button>
        </Box>
      </Card>
    </Box>
  )
}
