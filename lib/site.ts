export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bedomax.com").replace(/\/$/, "")
export const SITE_NAME = "Bedo"
export const SITE_HANDLE = "@bedomax"
export const PERSON_NAME = "Bedo Maximiliano Cáceres Bernal"
export const PERSON_SHORT_NAME = "Bedo Maximiliano Cáceres"
export const ORGANIZATION_NAME = "Bedomax SpA"
export const PERSON_ID = `${SITE_URL}/#person`
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BLOG_ID = `${SITE_URL}/blog#blog`

export const CONTACT_EMAIL = "i@bedomax.com"
export const CONTACT_PHONE_DISPLAY = "+56 9 5613 4306"
export const CALENDLY_URL = "https://calendly.com/bedomax"
export const WHATSAPP_URL = "https://wa.me/56956134306"

export const SOCIAL = {
  instagram: "https://instagram.com/bedomax",
  x: "https://x.com/bedomax",
  facebook: "https://facebook.com/bedomax",
  linkedin: "https://www.linkedin.com/in/bedomax/",
  github: "https://github.com/bedomax",
  spotify: "https://open.spotify.com/user/bedomax",
} as const

export const FOOTER_SOCIAL_LINKS = [
  { name: "INSTAGRAM", href: SOCIAL.instagram },
  { name: "X", href: SOCIAL.x },
  { name: "FACEBOOK", href: SOCIAL.facebook },
  { name: "LINKEDIN", href: SOCIAL.linkedin },
  { name: "GITHUB", href: SOCIAL.github },
  { name: "SPOTIFY", href: SOCIAL.spotify },
] as const

export const CONTACT_SOCIAL_LINKS = [
  { name: "LinkedIn", href: SOCIAL.linkedin },
  { name: "GitHub", href: SOCIAL.github },
  { name: "Instagram", href: SOCIAL.instagram },
] as const

export const SAME_AS = [SOCIAL.github, SOCIAL.linkedin, SOCIAL.x, SOCIAL.instagram] as const

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1024,
  height: 576,
  alt: "Soy Bedo, Forward Deployed Engineer, product designer, and entrepreneur, over a blue mountain landscape.",
}

export function whatsappHref(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}
