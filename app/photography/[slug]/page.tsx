import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { getPhotoById, photos } from "@/lib/photography"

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
  const title = text.title
  const description = photo.alt

  return {
    title,
    description,
    alternates: {
      canonical: `/photography/${photo.id}`,
    },
    openGraph: {
      title,
      description,
      url: `/photography/${photo.id}`,
      type: "article",
      images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [photo.src],
    },
  }
}

export default async function PhotographyPhotoPage({ params }: PhotoPageProps) {
  const { slug } = await params
  const photo = getPhotoById(slug)
  if (!photo) notFound()

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <Header overlay />
      <PhotoLightbox photoId={photo.id} />
    </div>
  )
}
