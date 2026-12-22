import { yupResolver } from '@hookform/resolvers/yup'
import { Alert, Box, Button, Card, Container, TextField, Typography } from '@mui/material'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { errorMessage } from '../../api/http'
import { createInquiry } from '../../api/inquiries'
import Seo from '../../components/Seo'
import { useToast } from '../../components/Toast'
import Section from '../components/Section'
import ShopsMap from '../components/ShopsMap'
import { useSettings, useShops } from '../hooks'

const schema = yup.object({
  name: yup.string().trim().required('Please enter your name'),
  phone: yup.string().trim().matches(/^[0-9+\-\s]{7,20}$/, 'Enter a valid phone number').required('Please enter your phone number'),
  message: yup.string().trim().required('Please write a message').max(2000),
})
type FormValues = yup.InferType<typeof schema>

export default function Contact() {
  const toast = useToast()
  const { data: settings } = useSettings()
  const { data: shops } = useShops()
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({ resolver: yupResolver(schema) })

  const sendMutation = useMutation({
    mutationFn: createInquiry,
    onSuccess: () => { toast('Thank you! We will contact you soon.'); reset() },
    onError: (e) => toast(errorMessage(e), 'error'),
  })

  return (
    <>
      <Seo title="Contact Us" description="Contact CC Laptop by phone, WhatsApp or visit our shops in Hafeez Center, Gulberg and Baghbanpura, Lahore." />
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
        <Typography variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.4rem' }, mb: 1 }}>Contact us</Typography>
        <Typography color="text.secondary" sx={{ mb: 5 }}>Call or WhatsApp {settings?.phone}, or send us a message.</Typography>
        <Card sx={{ p: { xs: 3, md: 4 }, maxWidth: 640 }}>
          <Box component="form" noValidate onSubmit={handleSubmit((v) => sendMutation.mutate(v))} sx={{ display: 'grid', gap: 2 }}>
            {sendMutation.isSuccess && <Alert severity="success">Message sent. Thank you!</Alert>}
            <TextField label="Your name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} />
            <TextField label="Phone number" {...register('phone')} error={!!errors.phone} helperText={errors.phone?.message} />
            <TextField label="Message" multiline minRows={4} {...register('message')} error={!!errors.message} helperText={errors.message?.message} />
            <Button type="submit" size="large" disabled={sendMutation.isPending} sx={{ justifySelf: 'start' }}>
              {sendMutation.isPending ? 'Sending...' : 'Send message'}
            </Button>
          </Box>
        </Card>
      </Container>
      <Section eyebrow="FIND US" title="Our shops" center><ShopsMap shops={shops} /></Section>
    </>
  )
}
