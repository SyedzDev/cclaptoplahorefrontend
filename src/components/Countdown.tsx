import { Typography, type TypographyProps } from '@mui/material'
import { useEffect, useState } from 'react'

// Returns remaining time text like "02d 14h 30m" (or null when finished)
export function useCountdown(endsAt: string | null | undefined) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(timer)
  }, [])

  if (!endsAt) return null
  const diff = new Date(endsAt).getTime() - now
  if (diff <= 0) return null
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m`
}

interface Props extends TypographyProps { endsAt: string | null | undefined; label?: string }

export default function Countdown({ endsAt, label = 'Sale ends in', ...rest }: Props) {
  const text = useCountdown(endsAt)
  if (!text) return null
  return (
    <Typography variant="body2" fontWeight={600} {...rest}>
      {label} {text}
    </Typography>
  )
}
