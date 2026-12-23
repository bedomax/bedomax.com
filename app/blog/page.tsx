import { Metadata } from "next"
import { Suspense } from "react"
import { Header } from "@/components/header"
import { BlogContent } from "@/components/blog-content"
import { getAllPosts } from "@/lib/blog"
import { socialMetadata } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

const title = "Stories on Building and Tech"
const description =
  "Notes on building products, technology, and staying curious. Read stories about shipping work, choosing tools, and paying attention, then get in touch."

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

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const params = await searchParams
  const canonical = blogCanonical(params.page, params.q)
  const searching = Boolean(params.q?.trim())

  return {
    title,
    description,
    alternates: {
      canonical,
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    robots: searching ? { index: false, follow: true } : undefined,
    ...socialMetadata({
      title: `${title} | Bedo - Software Engineer`,
      description,
      url: canonical,
    }),
  }
}

export default async function BlogPage() {
  const posts = await getAllPosts()
  const siteUrl = SITE_URL
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog | Bedo",
    description,
    url: `${siteUrl}/blog`,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "Bedo Maximiliano Cáceres",
      url: siteUrl,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `${siteUrl}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        name: post.author || "Bedo",
      },
    })),
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header overlay />
      <Suspense fallback={null}>
        <BlogContent articles={posts} />
      </Suspense>
    </div>
  )
}
