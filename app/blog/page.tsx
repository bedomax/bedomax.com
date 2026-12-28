import { Metadata } from "next"
import { Suspense } from "react"
import { Header } from "@/components/header"
import { BlogContent } from "@/components/blog-content"
import { getAllPosts } from "@/lib/blog"
import { getLocale } from "@/lib/locale"
import { socialMetadata } from "@/lib/seo"
import { BLOG_ID, PERSON_ID, PERSON_NAME, SITE_URL } from "@/lib/site"

interface BlogPageProps {
  searchParams: Promise<{
    page?: string
    q?: string
  }>
}

function blogCanonical(page?: string, query?: string) {
  const pageNumber = Math.max(1, Number(page || "1") || 1)
  if (query?.trim()) return "/blog"
  return pageNumber > 1 ? `/blog?page=${pageNumber}` : "/blog"
}

function blogCopy(locale: "en" | "es") {
  if (locale === "en") {
    return {
      title: "Blog",
      description:
        "Notes on building software, AI products, projects, and life. Read the latest stories and get in touch if you want to talk about a project soon.",
    }
  }
  return {
    title: "Blog",
    description:
      "Notas sobre construir software, productos con IA, proyectos y la vida. Lee las últimas historias y escríbeme si quieres conversar sobre un proyecto hoy.",
  }
}

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const params = await searchParams
  const locale = getLocale()
  const copy = blogCopy(locale)
  const canonical = blogCanonical(params.page, params.q)
  const searching = Boolean(params.q?.trim())

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    robots: searching ? { index: false, follow: true } : undefined,
    ...socialMetadata({
      title: `${copy.title} | Bedo`,
      description: copy.description,
      url: canonical,
      locale: locale === "es" ? "es_LA" : "en_US",
    }),
  }
}

export default async function BlogPage() {
  const posts = await getAllPosts()
  const locale = getLocale()
  const copy = blogCopy(locale)
  const siteUrl = SITE_URL
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    name: "Blog | Bedo",
    description: copy.description,
    url: `${siteUrl}/blog`,
    inLanguage: locale === "es" ? "es" : "en",
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON_NAME,
      url: siteUrl,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: locale === "es" ? post.titleEs || post.title : post.title,
      description: locale === "es" ? post.excerptEs || post.excerpt : post.excerpt,
      datePublished: post.date,
      url: `${siteUrl}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PERSON_NAME,
      },
    })),
  }

  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip bg-brand-500 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header overlay />
      <Suspense fallback={null}>
        <BlogContent articles={posts} />
      </Suspense>
    </div>
  )
}
