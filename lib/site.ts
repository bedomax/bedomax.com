export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bedomax.com").replace(/\/$/, "")
export const SITE_NAME = "Bedo - Software Engineer"
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
}
