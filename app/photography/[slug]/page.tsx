import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { getPhotoById, photos } from "@/lib/photography"
import { clipMeta, generateBreadcrumbSchema, generateImageObjectSchema, socialMetadata } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

type PhotoPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return photos.map((photo) => ({ slug: photo.id }))
}

export async function generateMetadata({ params }: PhotoPageProps): Promise<Metadata> {
  const { slug } = await params
  const photo = getPhotoById(slug)
  if (!photo) notFound()

  const locale = getLocale()
  const copy = messages(locale).photography
  const text = copy.photos[photo.id as keyof typeof copy.photos]
  const title = text.seoTitle
  const caption = text.title.replace(/\.$/, "")
  const description = clipMeta(
    text.title.length >= 140
      ? text.title
      : locale === "es"
        ? `${caption}. Fotografía de montaña y viaje de Bedo Maximiliano Cáceres Bernal.`
        : `${caption}. ${photo.alt} A photograph by Bedo Maximiliano Cáceres Bernal.`,
  )

  return {
    title,
    description,
    alternates: {
      canonical: `/photography/${photo.id}`,
    },
    ...socialMetadata({
      title: `${title} | Bedo`,
      description,
      url: `/photography/${photo.id}`,
      type: "article",
      locale: locale === "es" ? "es_LA" : "en_US",
      images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }],
    }),
  }
}

export default async function PhotographyPhotoPage({ params }: PhotoPageProps) {
  const { slug } = await params
  const photo = getPhotoById(slug)
  if (!photo) notFound()

  const locale = getLocale()
  const copy = messages(locale).photography
  const text = copy.photos[photo.id as keyof typeof copy.photos]
  const pageUrl = `${SITE_URL}/photography/${photo.id}`
  const imageSchema = generateImageObjectSchema({
    name: text.seoTitle,
    description: text.title,
    url: pageUrl,
    contentUrl: `${SITE_URL}${photo.src}`,
    width: photo.width,
    height: photo.height,
    datePublished: photo.date,
  })
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: locale === "es" ? "Inicio" : "Home", url: SITE_URL },
    { name: locale === "es" ? "Fotografía" : "Photography", url: `${SITE_URL}/photography` },
    { name: text.seoTitle, url: pageUrl },
  ])

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-brand-500 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header overlay />
      <div className="flex-1">
        <PhotoLightbox photoId={photo.id} />
      </div>
      <Footer />
    </div>
  )
}
