import { Metadata } from "next"
import { Header } from "@/components/header"
import { BlogContent } from "@/components/blog-content"
import { getAllPosts } from "@/lib/blog"

const description =
  "Notes on building products, technology, and staying curious. Stories from Bedo about shipping work, choosing tools, and paying attention."

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: "Blog | Bedo - Software Engineer",
    description,
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Bedo - Software Engineer",
    description,
  },
}

export default async function BlogPage() {
  const posts = await getAllPosts()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bedomax.com"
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
