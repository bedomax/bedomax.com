import type React from "react"
import type { Metadata } from "next"
import { Inter, Lato, Montserrat } from "next/font/google"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { LocaleProvider } from "@/components/locale-provider"
import { getLocale } from "@/lib/locale"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"
import "./globals.css"

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
  preload: true,
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-inter",
  display: "swap",
})

const sourceSerif = localFont({
  src: [
    { path: "./fonts/source-serif-4-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-serif-4-latin-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-source-serif",
  display: "swap",
})

const siteUrl = SITE_URL
const siteName = SITE_NAME
const siteDescription =
  "Sitio personal de Bedo. Software, productos con IA, blog y asesoría técnica y de producto."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "Software Engineer",
    "Software Developer",
    "Entrepreneur",
    "Growth Hacker",
    "Web Development",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Ruby on Rails",
    "Bedo",
    "bedomax",
  ],
  authors: [{ name: "Bedo", url: siteUrl }],
  creator: "Bedo",
  publisher: "Bedo",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: siteUrl,
    siteName: siteName,
    title: siteName,
    description: siteDescription,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    creator: "@bedomax",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  // NOTE: no site-wide canonical here — Next.js metadata inheritance would make
  // every route canonicalize to the homepage. Each page declares its own.
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = getLocale()
  // Structured Data (JSON-LD) for SEO
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bedo Maximiliano Cáceres",
    alternateName: "Bedo",
    url: "https://www.bedomax.com",
    jobTitle: "Ingeniero de software y asesor de productos con IA",
    description:
      "Ingeniero de software con más de 20 años construyendo productos digitales. Asesoro a fundadores y equipos para llevar proyectos y prototipos de IA a productos reales.",
    inLanguage: ["es", "en"],
    knowsLanguage: ["es", "en"],
    knowsAbout: [
      "Inteligencia Artificial",
      "Desarrollo de software con IA",
      "Agentes de IA",
      "Vibe coding",
      "Desarrollo de productos digitales",
      "Arquitectura de software",
      "Startups",
      "AgTech",
      "LegalTech",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Bedomax SpA",
      url: "https://www.bedomax.com",
    },
    areaServed: ["Latinoamérica", "España", "Ecuador", "Chile"],
    sameAs: [
      "https://github.com/bedomax",
      "https://www.linkedin.com/in/bedomax/",
      "https://x.com/bedomax",
      "https://instagram.com/bedomax",
    ],
    image: "https://www.bedomax.com/images/about-avatar.png",
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bedo - Software, productos con IA y asesoría",
    url: "https://www.bedomax.com",
    inLanguage: "es",
    description: "Sitio personal de Bedo. Software, productos con IA, blog y asesoría técnica y de producto.",
    author: {
      "@type": "Person",
      name: "Bedo",
    },
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${lato.variable} ${montserrat.variable} ${inter.variable} ${sourceSerif.variable} font-sans antialiased`}>
        <LocaleProvider locale={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
        </LocaleProvider>
      </body>
    </html>
  )
}
