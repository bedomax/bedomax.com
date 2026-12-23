import { Metadata } from "next"
import { Header } from "@/components/header"
import { BlogContent } from "@/components/blog-content"
import { getAllPosts } from "@/lib/blog"
import { socialMetadata } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

const description =
  "Notes on building products, technology, and staying curious. Read stories about shipping work, choosing tools, and paying attention, then get in touch."

export const metadata: Metadata = {
  title: "Stories on Building and Tech",
  description,
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  ...socialMetadata({
    title: "Stories on Building and Tech | Bedo - Software Engineer",
    description,
    url: "/blog",
  }),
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
      <BlogContent articles={posts} />
    </div>
  )
}
