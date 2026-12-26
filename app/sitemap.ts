import { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog"
import { photos } from "@/lib/photography"
import { SITE_URL } from "@/lib/site"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL

  const routes = ["", "/about", "/services", "/projects", "/photography", "/blog", "/contact"]

  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" || route === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1 : route === "/blog" ? 0.9 : 0.8,
  }))

  const posts = await getAllPosts()
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00`),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const photoRoutes: MetadataRoute.Sitemap = photos.map((photo) => ({
    url: `${baseUrl}/photography/${photo.id}`,
    lastModified: photo.date ? new Date(`${photo.date}T00:00:00`) : new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const llmsRoute: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ]

  return [...staticRoutes, ...llmsRoute, ...blogRoutes, ...photoRoutes]
}
