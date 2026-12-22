import { yupResolver } from '@hookform/resolvers/yup'
import DeleteIcon from '@mui/icons-material/Close'
import {
  Alert, Box, Button, Card, FormControlLabel, IconButton, MenuItem, Switch, TextField, Typography,
} from '@mui/material'
import { DateTimePicker } from '@mui/x-date-pickers'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { Controller, useForm, type Resolver } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import * as yup from 'yup'
import { getBrands } from '../../api/brands'
import { getCategories } from '../../api/categories'
import { errorMessage } from '../../api/http'
import {
  adminCreateProduct, adminDeleteImage, adminGetProduct, adminUpdateProduct, adminUploadImages,
} from '../../api/products'
import type { ProductForm } from '../../api/types'
import { useToast } from '../../components/Toast'
import { formatPrice, imageUrl } from '../../utils/format'
import PageHeader from '../components/PageHeader'

const emptyForm: ProductForm = {
  title: '', slug: '', categoryId: '', brandId: '', condition: 'New', price: 0, discountPercent: 0,
  saleStartDate: null, saleEndDate: null, processor: '', generation: '', ram: '', storage: '', screen: '',
  gpu: '', battery: '', warranty: '', description: '', inStock: true, isFeatured: false, seoTitle: '', seoDescription: '',
}

const schema = yup.object({
  title: yup.string().trim().required('Title is required'),
  categoryId: yup.number().typeError('Choose a category').required('Choose a category'),
  price: yup.number().typeError('Enter a price').min(0, 'Price cannot be negative').required(),
  discountPercent: yup.number().typeError('Enter 0 to 90').min(0, 'Minimum 0').max(90, 'Maximum 90').required(),
  saleEndDate: yup.string().nullable().test('after-start', 'End date must be after the start date', function (end) {
    const start = this.parent.saleStartDate
    return !start || !end || dayjs(end).isAfter(dayjs(start))
  }),
})

// Text inputs that map 1:1 to API fields
const specFields: [keyof ProductForm, string][] = [
  ['processor', 'Processor'], ['generation', 'Generation'], ['ram', 'RAM'], ['storage', 'Storage'],
  ['screen', 'Screen'], ['gpu', 'GPU'], ['battery', 'Battery'], ['warranty', 'Warranty'],
]

export default function ProductFormPage() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()
  const toast = useToast()
  const queryClient = useQueryClient()
  const [newFiles, setNewFiles] = useState<File[]>([])

  const { data: brands = [] } = useQuery({ queryKey: ['brands'], queryFn: getBrands })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const { data: product, refetch } = useQuery({
    queryKey: ['admin-product', id], queryFn: () => adminGetProduct(Number(id)), enabled: isEdit,
  })

  const { register, control, handleSubmit, reset, watch, formState: { errors } } = useForm<ProductForm>({
    defaultValues: emptyForm, resolver: yupResolver(schema) as unknown as Resolver<ProductForm>,
  })

  // Fill the form when editing
  useEffect(() => {
    if (!product) return
    reset({
      ...emptyForm, ...Object.fromEntries(Object.entries(product).map(([k, v]) => [k, v ?? emptyForm[k as keyof ProductForm] ?? ''])),
      brandId: product.brandId ?? '', saleStartDate: product.saleStartDate, saleEndDate: product.saleEndDate,
    } as ProductForm)
  }, [product, reset])

  // Live preview (the API calculates the real price when saved)
  const [price, discount] = watch(['price', 'discountPercent'])
  const previewFinal = Math.round((Number(price) || 0) * (100 - (Number(discount) || 0)) / 100)

  const saveMutation = useMutation({
    mutationFn: async (form: ProductForm) => {
      const saved = isEdit ? await adminUpdateProduct(Number(id), form) : await adminCreateProduct(form)
      if (newFiles.length > 0) await adminUploadImages(saved.id, newFiles)
      return saved
    },
    onSuccess: () => {
      toast(isEdit ? 'Product updated' : 'Product created')
      queryClient.invalidateQueries({ queryKey: ['admin-products'] })
      navigate('/admin/products')
    },
    onError: (e) => toast(errorMessage(e), 'error'),
  })

  const deleteImage = async (imageId: number) => {
    try {
      await adminDeleteImage(Number(id), imageId)
      refetch()
    } catch (e) {
      toast(errorMessage(e), 'error')
    }
  }

  return (
    <>
      <PageHeader title={isEdit ? 'Edit product' : 'Add product'} />
      <Box component="form" onSubmit={handleSubmit((form) => saveMutation.mutate(form))} noValidate
        sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, alignItems: 'start' }}>

        <Box sx={{ display: 'grid', gap: 3 }}>
          <Card sx={{ p: 3, display: 'grid', gap: 2 }}>
            <Typography variant="h6">Basic details</Typography>
            <TextField label="Title" {...register('title')} error={!!errors.title} helperText={errors.title?.message} />
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' } }}>
              <Controller name="categoryId" control={control} render={({ field }) => (
                <TextField select label="Category" {...field} error={!!errors.categoryId} helperText={errors.categoryId?.message}>
                  {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
                </TextField>
              )} />
              <Controller name="brandId" control={control} render={({ field }) => (
                <TextField select label="Brand" {...field}>
                  <MenuItem value="">None</MenuItem>
                  {brands.map((b) => <MenuItem key={b.id} value={b.id}>{b.name}</MenuItem>)}
                </TextField>
              )} />
              <Controller name="condition" control={control} render={({ field }) => (
                <TextField select label="Condition" {...field}>
                  <MenuItem value="New">New</MenuItem><MenuItem value="Used">Used</MenuItem>
                </TextField>
              )} />
            </Box>
            <TextField label="Description" multiline minRows={3} {...register('description')} />
          </Card>

          <Card sx={{ p: 3, display: 'grid', gap: 2 }}>
            <Typography variant="h6">Specifications</Typography>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              {specFields.map(([name, label]) => <TextField key={name} label={label} {...register(name)} />)}
            </Box>
          </Card>

          <Card sx={{ p: 3, display: 'grid', gap: 2 }}>
            <Typography variant="h6">Images</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              {product?.images.map((image) => (
                <Box key={image.id} sx={{ position: 'relative' }}>
                  <Box component="img" src={imageUrl(image.imageUrl)} sx={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 2, border: '1px solid #D6E5F1' }} />
                  <IconButton size="small" onClick={() => deleteImage(image.id)} sx={{ position: 'absolute', top: -8, right: -8, bgcolor: '#fff', border: '1px solid #D6E5F1' }}><DeleteIcon fontSize="small" /></IconButton>
                </Box>
              ))}
              {newFiles.map((file, index) => (
                <Box key={index} sx={{ position: 'relative' }}>
                  <Box component="img" src={URL.createObjectURL(file)} sx={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 2, border: '2px dashed #0F2854' }} />
                  <IconButton size="small" onClick={() => setNewFiles((files) => files.filter((_, i) => i !== index))} sx={{ position: 'absolute', top: -8, right: -8, bgcolor: '#fff', border: '1px solid #D6E5F1' }}><DeleteIcon fontSize="small" /></IconButton>
                </Box>
              ))}
            </Box>
            <Button component="label" variant="outlined" sx={{ justifySelf: 'start' }}>
              Choose images
              <input hidden multiple type="file" accept="image/*"
                onChange={(e) => { setNewFiles((files) => [...files, ...Array.from(e.target.files ?? [])]); e.target.value = '' }} />
            </Button>
            <Typography variant="caption" color="text.secondary">New images (dashed border) are uploaded when you press Save.</Typography>
          </Card>

          <Card sx={{ p: 3, display: 'grid', gap: 2 }}>
            <Typography variant="h6">SEO</Typography>
            <TextField label="SEO title" {...register('seoTitle')} />
            <TextField label="SEO description" multiline minRows={2} {...register('seoDescription')} />
            <TextField label="Slug (optional, made from the title if empty)" {...register('slug')} />
          </Card>
        </Box>

        <Box sx={{ display: 'grid', gap: 3, position: { lg: 'sticky' }, top: { lg: 88 } }}>
          <Card sx={{ p: 3, display: 'grid', gap: 2 }}>
            <Typography variant="h6">Price & discount</Typography>
            <TextField label="Price (Rs)" type="number" {...register('price')} error={!!errors.price} helperText={errors.price?.message} />
            <TextField label="Discount % (0 - 90)" type="number" {...register('discountPercent')} error={!!errors.discountPercent} helperText={errors.discountPercent?.message} />
            <Controller name="saleStartDate" control={control} render={({ field }) => (
              <DateTimePicker label="Sale start (optional)" value={field.value ? dayjs(field.value) : null}
                onChange={(v) => field.onChange(v ? v.toISOString() : null)} slotProps={{ field: { clearable: true } }} />
            )} />
            <Controller name="saleEndDate" control={control} render={({ field }) => (
              <DateTimePicker label="Sale end (optional)" value={field.value ? dayjs(field.value) : null}
                onChange={(v) => field.onChange(v ? v.toISOString() : null)}
                slotProps={{ field: { clearable: true }, textField: { error: !!errors.saleEndDate, helperText: errors.saleEndDate?.message } }} />
            )} />
            <Alert icon={false} severity="info" sx={{ bgcolor: '#F2F8FC', color: 'text.primary' }}>
              <b>Final price: {formatPrice(previewFinal)}</b><br />
              You save {formatPrice((Number(price) || 0) - previewFinal)}
            </Alert>
            <Typography variant="caption" color="text.secondary">A running campaign may give a higher discount. The shop shows the higher one.</Typography>
          </Card>

          <Card sx={{ p: 3, display: 'grid' }}>
            <Controller name="inStock" control={control} render={({ field }) => (
              <FormControlLabel label="In stock" control={<Switch checked={field.value} onChange={(e) => field.onChange(e.target.checked)} />} />
            )} />
            <Controller name="isFeatured" control={control} render={({ field }) => (
              <FormControlLabel label="Featured on home page" control={<Switch checked={field.value} onChange={(e) => field.onChange(e.target.checked)} />} />
            )} />
          </Card>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button type="submit" size="large" fullWidth disabled={saveMutation.isPending}>{saveMutation.isPending ? 'Saving...' : 'Save product'}</Button>
            <Button variant="outlined" size="large" onClick={() => navigate('/admin/products')}>Cancel</Button>
          </Box>
        </Box>
      </Box>
    </>
  )
}
