/**
 * SEO Utilities
 * Helper functions for SEO and structured data
 */

import { DEFAULT_OG_IMAGE, PERSON_ID, PERSON_NAME } from "@/lib/site"

type SocialImage = {
  url: string
  width?: number
  height?: number
  alt?: string
}

export function clipMeta(text: string, max = 160) {
  const value = text.trim().replace(/\s+/g, " ")
  if (value.length <= max) return value
  const sliced = value.slice(0, max - 1)
  const lastSpace = sliced.lastIndexOf(" ")
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`
}

export function socialMetadata({
  title,
  description,
  url,
  type = "website",
  images = [DEFAULT_OG_IMAGE],
  locale = "es_LA",
}: {
  title: string
  description: string
  url: string
  type?: "website" | "article"
  images?: SocialImage[]
  locale?: "es_LA" | "en_US"
}) {
  return {
    openGraph: {
      title,
      description,
      url,
      type,
      locale,
      images,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: images.map((image) => image.url),
    },
  }
}

export interface PersonSchema {
  "@context": string
  "@type": string
  name: string
  url: string
  jobTitle?: string
  description?: string
  sameAs?: string[]
  image?: string
}

export interface WebsiteSchema {
  "@context": string
  "@type": string
  name: string
  url: string
  description?: string
  author?: {
    "@type": string
    name: string
  }
}

/**
 * Generate Person structured data (JSON-LD)
 */
export function generatePersonSchema(
  name: string,
  url: string,
  jobTitle?: string,
  description?: string,
  socialLinks?: string[],
  image?: string
): PersonSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url,
    ...(jobTitle && { jobTitle }),
    ...(description && { description }),
    ...(socialLinks && socialLinks.length > 0 && { sameAs: socialLinks }),
    ...(image && { image }),
  }
}

/**
 * Generate Website structured data (JSON-LD)
 */
export function generateWebsiteSchema(
  name: string,
  url: string,
  description?: string,
  authorName?: string
): WebsiteSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    ...(description && { description }),
    ...(authorName && {
      author: {
        "@type": "Person",
        name: authorName,
      },
    }),
  }
}

/**
 * Generate BreadcrumbList structured data (JSON-LD)
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateImageObjectSchema({
  name,
  description,
  url,
  contentUrl,
  width,
  height,
  datePublished,
}: {
  name: string
  description: string
  url: string
  contentUrl: string
  width: number
  height: number
  datePublished?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name,
    description,
    url,
    contentUrl,
    width,
    height,
    ...(datePublished && { datePublished }),
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON_NAME,
    },
  }
}
