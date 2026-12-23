import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { getPostBySlug, getAllPostSlugs } from "@/lib/blog"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
]

function formatDate(date: string, locale: "en" | "es") {
  return new Date(`${date.slice(0, 10)}T00:00:00`)
    .toLocaleDateString(locale === "es" ? "es-CL" : "en-US", { month: "long", day: "numeric", year: "numeric" })
    .toUpperCase()
}

export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const locale = getLocale()
  const title = locale === "es" && post.titleEs ? post.titleEs : post.title
  const description = (locale === "es" && post.excerptEs ? post.excerptEs : post.excerpt).slice(0, 160)
  const image = post.image || "/og-image.png"

  return {
    title,
    description,
    authors: [{ name: post.author || "Bedo" }],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: post.author ? [post.author] : undefined,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const locale = getLocale()
  const blog = messages(locale).blog
  const translated = blog.posts[slug as keyof typeof blog.posts]
  const spanish = locale === "es"
  const category =
    post.category in blog.filters
      ? blog.filters[post.category as keyof typeof blog.filters]
      : post.categoryLabel
  const titleLines = spanish ? post.titleLinesEs || translated?.lines : post.titleLines
  const excerptLines = spanish ? post.excerptLinesEs || translated?.excerptLines : post.excerptLines
  const title = spanish ? post.titleEs || translated?.title || post.title : post.title
  const excerpt = spanish ? post.excerptEs || translated?.excerpt || post.excerpt : post.excerpt
  const note = spanish ? post.noteEs || post.note : post.note
  const body = spanish && post.contentEs ? post.contentEs : post.content
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bedomax.com"
  const pageUrl = `${siteUrl}/blog/${slug}`
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: spanish ? "es" : "en",
    articleSection: category,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: post.image || `${siteUrl}/og-image.png`,
    author: {
      "@type": "Person",
      name: post.author || "Bedo Maximiliano Cáceres",
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: "Bedo Maximiliano Cáceres",
      url: siteUrl,
    },
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: spanish ? "Inicio" : "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: title, item: pageUrl },
    ],
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-brand-500 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header overlay />

      <article className="relative z-10 px-4 pt-4 sm:px-6 lg:px-12 lg:pt-[104px]">
        <header className="mt-5 lg:mt-6">
          <nav aria-label="Breadcrumb">
            <Link href="/blog" className="inline-flex flex-col gap-1">
              <span className="font-sans text-[15px] font-bold leading-5">{blog.back}</span>
              <span className="h-1 w-full bg-brand-accent" />
            </Link>
          </nav>

          <p className="mt-4 font-sans text-xs tracking-[1.8px]">
            {String(category).toUpperCase()} · <time dateTime={post.date}>{formatDate(post.date, locale)}</time> ·{" "}
            {post.minutes} {blog.min}
          </p>

          <h1 className="mt-2 max-w-[820px] font-heading text-[36px] font-extrabold leading-[0.96] tracking-[-1.2px] sm:text-[48px] lg:text-[56px] lg:leading-[52px] lg:tracking-[-2px]">
            {titleLines ? (
              titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))
            ) : (
              title
            )}
          </h1>

          <p className="mt-3 max-w-[760px] font-serif text-[20px] leading-[1.2] tracking-[-0.2px] sm:text-[24px] lg:text-[27px] lg:leading-[31px] lg:tracking-[-0.32px]">
            {excerptLines ? (
              excerptLines.map((line) => (
                <span key={line} className="lg:block">
                  {line.endsWith(",") ? `${line} ` : line}
                </span>
              ))
            ) : (
              excerpt
            )}
          </p>

          <p className="mt-4 font-sans text-[15px] font-bold leading-5">
            {blog.by}{" "}
            <Link href="/about" rel="author" className="underline decoration-brand-accent underline-offset-4">
              {post.author || "Bedo"}
            </Link>
          </p>
          {note ? <p className="font-serif text-[15px] italic leading-6">{note}</p> : null}
        </header>

        <div
          className="article-body mt-6 max-w-[820px] font-serif text-[18px] leading-[28px] lg:text-[20px] lg:leading-[30px]
            [&_p]:mb-5
            [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-[26px] [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:tracking-[-0.4px] sm:[&_h2]:text-[30px]
            [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-[22px] [&_h3]:font-bold
            [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-brand-accent [&_blockquote]:pl-4 [&_blockquote]:text-[22px] [&_blockquote]:leading-[30px]
            [&_figure]:my-6
            [&_img]:h-auto [&_img]:w-full
            [&_figcaption]:mt-2 [&_figcaption]:font-sans [&_figcaption]:text-[13px] [&_figcaption]:not-italic [&_figcaption]:leading-5
            [&_a]:underline [&_a]:underline-offset-4
            [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-5
            [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-5
            [&_li]:mb-1
            [&_pre]:mb-5 [&_pre]:overflow-x-auto [&_pre]:bg-black/20 [&_pre]:p-4
            [&_code]:font-sans [&_code]:text-[0.92em]"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </article>

      <div className="relative z-10 mt-10 flex flex-col gap-4 px-4 pb-8 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-12">
        <Link href="/" className="font-sans text-xs">
          @bedomax
        </Link>
        <nav aria-label="Social links" className="flex gap-8 font-sans text-xs tracking-[1.45px]">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
