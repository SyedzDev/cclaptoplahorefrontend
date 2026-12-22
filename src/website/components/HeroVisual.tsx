import { Box, Skeleton } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { getBanners } from '../../api/banners'
import { imageUrl } from '../../utils/format'
import HeroCallouts from './HeroCallouts'
import HeroPhoto from './HeroPhoto'

// The 3D scene is a separate chunk, only downloaded on the home page.
const Hero3D = lazy(() => import('./Hero3D'))

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

// Low-end phones and browsers without WebGL get a light static picture instead.
function useStaticFallback() {
  return useMemo(() => {
    const smallScreen = window.innerWidth < 700
    const weakDevice = (navigator.hardwareConcurrency ?? 8) <= 4
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !hasWebGL() || (smallScreen && weakDevice) || reducedMotion
  }, [])
}

function StaticLaptop() {
  return (
    <Box component="svg" viewBox="0 0 400 280" sx={{ width: '100%', maxWidth: 460 }} role="img" aria-label="Laptop">
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D6E5F1" /><stop offset="1" stopColor="#9DBFDD" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="248" rx="150" ry="12" fill="#0F2854" opacity=".12" />
      <rect x="70" y="30" width="260" height="170" rx="12" fill="url(#silver)" />
      <rect x="82" y="42" width="236" height="146" rx="6" fill="#0F2854" />
      <text x="200" y="120" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="Inter, Arial">CC Laptop</text>
      <path d="M40 205h320l-14 28a12 12 0 0 1-11 7H65a12 12 0 0 1-11-7z" fill="url(#silver)" />
    </Box>
  )
}

// Where the hero picture comes from (first match wins):
//  1. the first active Banner in the admin panel (upload your HP laptop photo there)
//  2. the file  public/hero-laptop.png
//  3. the animated 3D laptop
const STATIC_PHOTO = '/hero-laptop.png'

function useStaticPhotoExists() {
  const [exists, setExists] = useState<boolean | null>(null)
  useEffect(() => {
    const img = new Image()
    img.onload = () => setExists(true)
    img.onerror = () => setExists(false)
    img.src = STATIC_PHOTO
  }, [])
  return exists
}

export default function HeroVisual() {
  const useStatic = useStaticFallback()
  const { data: banners, isLoading } = useQuery({ queryKey: ['banners'], queryFn: getBanners })
  const staticPhoto = useStaticPhotoExists()
  const banner = banners?.[0]

  // wait until we know which picture to show, so the 3D scene is not downloaded for nothing
  const deciding = isLoading || staticPhoto === null
  const photo = banner?.imageUrl ? imageUrl(banner.imageUrl) : staticPhoto ? STATIC_PHOTO : null

  return (
    <Box sx={{ position: 'relative', height: { xs: 340, md: 500 }, display: 'grid', placeItems: 'center' }}>
      {deciding ? (
        <Skeleton variant="rounded" width="80%" height="60%" sx={{ borderRadius: 6 }} />
      ) : photo ? (
        <HeroPhoto src={photo} title={banner?.title || 'CC Laptop'} subtitle={banner?.subtitle || 'Every laptop tested'} />
      ) : useStatic ? (
        <StaticLaptop />
      ) : (
        <Suspense fallback={<Skeleton variant="rounded" width="80%" height="60%" sx={{ borderRadius: 6 }} />}>
          <Box sx={{ width: '100%', height: '100%' }}><Hero3D /></Box>
        </Suspense>
      )}
      <HeroCallouts />
    </Box>
  )
}
