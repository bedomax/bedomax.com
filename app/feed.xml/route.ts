import { getAllPosts } from "@/lib/blog"
import { SITE_URL } from "@/lib/site"

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export async function GET() {
  const siteUrl = SITE_URL
  const posts = await getAllPosts()
  const items = posts
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}`
      const title = post.titleEs || post.title
      const excerpt = post.excerptEs || post.excerpt
      return `<item>
        <title>${escapeXml(title)}</title>
        <link>${url}</link>
        <guid>${url}</guid>
        <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
        <description>${escapeXml(excerpt)}</description>
        <category>${escapeXml(post.categoryLabel)}</category>
      </item>`
    })
    .join("")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Bedo</title>
    <link>${siteUrl}/blog</link>
    <description>Notas sobre construir software, productos con IA, proyectos y la vida.</description>
    <language>es</language>
    ${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
