import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { BlogActions } from "@/components/blog-actions"
import { Header } from "@/components/header"
import { getPostBySlug, getAllPostSlugs } from "@/lib/blog"
import { getLocale } from "@/lib/locale"
import { messages } from "@/lib/messages"
import { socialMetadata } from "@/lib/seo"
import { PERSON_ID, PERSON_NAME, SITE_URL } from "@/lib/site"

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
  return new Date(`${date.slice(0, 10)}T00:00:00`).toLocaleDateString(locale === "es" ? "es-CL" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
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
    authors: [{ name: PERSON_NAME }],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    ...socialMetadata({
      title,
      description,
      url: `/blog/${slug}`,
      type: "article",
      locale: locale === "es" ? "es_LA" : "en_US",
      images: [{ url: image }],
    }),
    openGraph: {
      title,
      description,
      url: `/blog/${slug}`,
      type: "article",
      locale: locale === "es" ? "es_LA" : "en_US",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: [PERSON_NAME],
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
  const title = spanish ? post.titleEs || translated?.title || post.title : post.title
  const excerpt = spanish ? post.excerptEs || translated?.excerpt || post.excerpt : post.excerpt
  const note = spanish ? post.noteEs || post.note : post.note
  const body = spanish && post.contentEs ? post.contentEs : post.content
  const siteUrl = SITE_URL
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
      "@id": PERSON_ID,
      name: PERSON_NAME,
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PERSON_NAME,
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

      <article className="relative z-10 px-4 pt-4 sm:px-6 lg:pl-12 lg:pr-[200px] lg:pt-[136px]">
        <header className="mt-5 lg:mt-8">
          <nav aria-label="Breadcrumb">
            <Link href="/blog" className="inline-flex min-h-11 flex-col justify-center gap-1">
              <span className="font-sans text-[15px] font-bold leading-5">{blog.back}</span>
              <span className="h-1 w-full bg-brand-accent" />
            </Link>
          </nav>

          <h1 className="mt-5 max-w-[52rem] font-heading text-[36px] font-extrabold leading-[1.05] tracking-[-1.2px] sm:text-[52px] lg:text-[64px] lg:leading-[1.02] lg:tracking-[-2px]">
            {titleLines ? (
              titleLines.map((line, index) => (
                <span key={line} className="block">
                  {index > 0 ? " " : null}
                  {line}
                </span>
              ))
            ) : (
              title
            )}
          </h1>

          <p className="mt-4 font-serif text-[16px] leading-6 text-white/80">
            {category} · <time dateTime={post.date}>{formatDate(post.date, locale)}</time> · {post.minutes} {blog.min}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="font-serif text-[16px] leading-6">
              {blog.by}{" "}
              <Link href="/about" rel="author" className="inline-flex min-h-11 items-center underline decoration-brand-accent underline-offset-4">
                {post.author || "Bedo"}
              </Link>
            </p>
            {post.gptzero ? (
              <a
                href={post.gptzero}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={blog.gptzero}
                className="inline-flex min-h-11 flex-col justify-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
              >
                <span className="font-sans text-[15px] font-bold leading-5">{blog.gptzeroBadge} ↗</span>
                <span className="h-1 w-full bg-brand-accent" />
              </a>
            ) : null}
          </div>
          {note ? <p className="font-serif text-[15px] italic leading-6">{note}</p> : null}
        </header>

        <div
          className="article-body mt-8 max-w-[52rem] font-serif text-[19px] leading-[1.65] lg:text-[21px] lg:leading-[1.65]
            [&_p]:mb-6
            [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-[26px] [&_h2]:font-extrabold [&_h2]:leading-[1.15] [&_h2]:tracking-[-0.4px] sm:[&_h2]:text-[30px]
            [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:font-heading [&_h3]:text-[22px] [&_h3]:font-bold
            [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-brand-accent [&_blockquote]:pl-4 [&_blockquote]:text-[22px] [&_blockquote]:leading-[1.45] [&_blockquote]:text-white/80
            [&_figure]:my-6
            [&_img]:h-auto [&_img]:w-full [&_img]:border [&_img]:border-white/50
            [&_figcaption]:mt-2 [&_figcaption]:font-sans [&_figcaption]:text-[13px] [&_figcaption]:not-italic [&_figcaption]:leading-5 [&_figcaption]:text-white/80
            [&_a]:underline [&_a]:underline-offset-4
            [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-5
            [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-5
            [&_li]:mb-1
            [&_pre]:mb-5 [&_pre]:overflow-x-auto [&_pre]:bg-black/20 [&_pre]:p-4
            [&_code]:font-sans [&_code]:text-[0.92em]"
          dangerouslySetInnerHTML={{ __html: body }}
        />
        <BlogActions slug={slug} title={title} />
      </article>

      <div className="relative z-10 mt-10 flex flex-col gap-4 px-4 pb-8 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:pl-12 lg:pr-[200px]">
        <Link href="/" className="inline-flex min-h-11 items-center font-sans text-xs">
          @bedomax
        </Link>
        <nav aria-label="Social links" className="flex gap-8 font-sans text-xs tracking-[1.45px]">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
