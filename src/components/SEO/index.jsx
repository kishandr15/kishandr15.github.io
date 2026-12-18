import { Helmet } from 'react-helmet-async'
import { Bio } from '../../data/constants'

const SEO = ({ title, description, image, url }) => {
  const defaultTitle = `${Bio.name} - Software Engineer (SDE-2) at Matters.AI | Portfolio`
  const defaultDescription = "Kishan DR (Kishan D R) - Software Engineer (SDE-2) at Matters.AI, building an AI-native data security platform. Full-stack: React, TypeScript, Python, PostgreSQL. Projects, experience and resume."
  const defaultImage = "https://kishandr.vercel.app/og-image.jpg?v=2"
  const defaultUrl = "https://kishandr.vercel.app/"

  const seo = {
    title: title || defaultTitle,
    description: description || defaultDescription,
    image: image || defaultImage,
    url: url || defaultUrl,
  }

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />

      {/* Open Graph */}
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />

      {/* Canonical */}
      <link rel="canonical" href={seo.url} />
    </Helmet>
  )
}

export default SEO

