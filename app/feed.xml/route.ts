import { getAllPosts } from "@/lib/blog"

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bedomax.com"
  const posts = await getAllPosts()
  const items = posts
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}`
      return `<item>
        <title>${escapeXml(post.title)}</title>
        <link>${url}</link>
        <guid>${url}</guid>
        <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
        <description>${escapeXml(post.excerpt)}</description>
        <category>${escapeXml(post.categoryLabel)}</category>
      </item>`
    })
    .join("")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Bedo</title>
    <link>${siteUrl}/blog</link>
    <description>Notes on building products, technology, and staying curious.</description>
    <language>en</language>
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
