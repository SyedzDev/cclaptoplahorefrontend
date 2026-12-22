import { Box, CircularProgress, Skeleton } from '@mui/material'

export function Loader() {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
      <CircularProgress color="inherit" size={28} />
    </Box>
  )
}

// Grid of skeleton cards while products load
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Box key={i}>
          <Skeleton variant="rounded" height={200} sx={{ borderRadius: 4 }} />
          <Skeleton width="80%" sx={{ mt: 1.5 }} />
          <Skeleton width="50%" />
        </Box>
      ))}
    </>
  )
}
