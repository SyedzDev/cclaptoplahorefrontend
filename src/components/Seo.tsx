import { Helmet } from 'react-helmet-async'

interface Props { title: string; description?: string; image?: string; noIndex?: boolean }

// Per-page title, description and Open Graph tags
export default function Seo({ title, description, image, noIndex }: Props) {
  const fullTitle = title.includes('CC Laptop') ? title : `${title} | CC Laptop`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:type" content="website" />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
    </Helmet>
  )
}
