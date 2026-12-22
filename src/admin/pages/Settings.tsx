import { yupResolver } from '@hookform/resolvers/yup'
import { Box, Button, Card, TextField } from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { errorMessage } from '../../api/http'
import { adminSaveSettings, getSettings } from '../../api/settings'
import type { Settings as SettingsData } from '../../api/types'
import { useToast } from '../../components/Toast'
import PageHeader from '../components/PageHeader'

const schema = yup.object({
  phone: yup.string().required('Phone is required'),
  whatsAppNumber: yup.string().required('WhatsApp number is required'),
  facebookUrl: yup.string().nullable(),
  instagramUrl: yup.string().nullable(),
  tikTokUrl: yup.string().nullable(),
  aboutText: yup.string().nullable(),
})

export default function Settings() {
  const toast = useToast()
  const queryClient = useQueryClient()
  const { data } = useQuery({ queryKey: ['settings'], queryFn: getSettings })
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SettingsData>({ resolver: yupResolver(schema) as never })

  useEffect(() => { if (data) reset(data) }, [data, reset])

  const saveMutation = useMutation({
    mutationFn: adminSaveSettings,
    onSuccess: () => { toast('Settings saved'); queryClient.invalidateQueries({ queryKey: ['settings'] }) },
    onError: (e) => toast(errorMessage(e), 'error'),
  })

  return (
    <>
      <PageHeader title="Settings" subtitle="Contact details, social links and About text" />
      <Card sx={{ p: 3, maxWidth: 720 }}>
        <Box component="form" onSubmit={handleSubmit((v) => saveMutation.mutate(v))} sx={{ display: 'grid', gap: 2 }}>
          <TextField label="Phone" {...register('phone')} error={!!errors.phone} helperText={errors.phone?.message} />
          <TextField label="WhatsApp number (with country code, e.g. 923259008989)" {...register('whatsAppNumber')} error={!!errors.whatsAppNumber} helperText={errors.whatsAppNumber?.message} />
          <TextField label="Facebook URL" {...register('facebookUrl')} />
          <TextField label="Instagram URL" {...register('instagramUrl')} />
          <TextField label="TikTok URL" {...register('tikTokUrl')} />
          <TextField label="About text" multiline minRows={5} {...register('aboutText')} />
          <Button type="submit" size="large" disabled={saveMutation.isPending} sx={{ justifySelf: 'start' }}>Save settings</Button>
        </Box>
      </Card>
    </>
  )
}
