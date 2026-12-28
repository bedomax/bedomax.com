export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bedomax.com").replace(/\/$/, "")
export const SITE_NAME = "Bedo"
export const PERSON_NAME = "Bedo Maximiliano Cáceres Bernal"
export const PERSON_ID = `${SITE_URL}/#person`
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BLOG_ID = `${SITE_URL}/blog#blog`
export const CALENDLY_URL = "https://calendly.com/bedomax"
export const WHATSAPP_URL = "https://wa.me/56956134306"
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1024,
  height: 576,
  alt: "Soy Bedo, AI software developer, product designer, and entrepreneur, over a blue mountain landscape.",
}

export function whatsappHref(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}
