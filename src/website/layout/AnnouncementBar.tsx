import CloseIcon from '@mui/icons-material/Close'
import { Box, IconButton, Typography } from '@mui/material'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Countdown from '../../components/Countdown'
import { useActiveCampaign } from '../hooks'

// Slim black bar with the running campaign and its countdown. Can be dismissed.
export default function AnnouncementBar() {
  const { campaign } = useActiveCampaign()
  const [hidden, setHidden] = useState(false)
  if (!campaign || hidden) return null

  return (
    <Box sx={{ bgcolor: 'primary.main', color: '#fff', py: 0.8, px: 5, position: 'relative', textAlign: 'center' }}>
      <Typography component={Link} to="/sale" variant="body2" sx={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>
        {campaign.title}
        <Countdown endsAt={campaign.endDate} label="· Ends in" component="span" variant="body2" sx={{ ml: 1, color: '#BDE8F5', display: { xs: 'none', sm: 'inline' } }} />
      </Typography>
      <IconButton size="small" onClick={() => setHidden(true)} aria-label="Close" sx={{ color: '#fff', position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}>
        <CloseIcon fontSize="small" />
      </IconButton>
    </Box>
  )
}
