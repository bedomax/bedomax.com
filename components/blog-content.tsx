"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState, type ReactNode } from "react"
import { useLocale } from "@/components/locale-provider"
import type { BlogListItem } from "@/lib/blog"

type Article = BlogListItem
const BLOG_PAGE_SIZE = 5

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
]

function formatPostDate(date: string, locale: "en" | "es") {
  const formatted = new Date(`${date}T00:00:00`).toLocaleDateString(locale === "es" ? "es-CL" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

function monthName(date: string, locale: "en" | "es") {
  const value = new Date(`${date.slice(0, 7)}-01T00:00:00`)
  const month = value.toLocaleDateString(locale === "es" ? "es-CL" : "en-US", { month: "long" })
  return `${month.charAt(0).toUpperCase()}${month.slice(1)}`
}

function archiveTitle(date: string, locale: "en" | "es") {
  return `${monthName(date, locale)} ${date.slice(0, 4)}`
}

function groupByYearMonth(articles: Article[]) {
  const years: { year: string; months: { key: string; articles: Article[] }[] }[] = []

  for (const article of articles) {
    const year = article.date.slice(0, 4)
    const key = article.date.slice(0, 7)
    let yearGroup = years[years.length - 1]
    if (yearGroup?.year !== year) {
      yearGroup = { year, months: [] }
      years.push(yearGroup)
    }
    let monthGroup = yearGroup.months[yearGroup.months.length - 1]
    if (monthGroup?.key !== key) {
      monthGroup = { key, articles: [] }
      yearGroup.months.push(monthGroup)
    }
    monthGroup.articles.push(article)
  }

  return years
}

function TimelineItem({
  children,
  last = false,
  tone,
}: {
  children: ReactNode
  last?: boolean
  tone: "year" | "month" | "post"
}) {
  const markerOffset = tone === "month" ? "mt-[10.5px]" : tone === "post" ? "mt-[8.5px]" : "mt-[4.5px]"
  const lineStart = tone === "month" ? "top-[14px]" : tone === "post" ? "top-[12px]" : "top-[8px]"

  return (
    <div className={`relative grid grid-cols-[7px_minmax(0,1fr)] gap-x-5 ${last ? "" : tone === "post" ? "pb-12" : "pb-8"}`}>
      {last ? null : <span className={`absolute bottom-0 left-[3px] w-px bg-white/25 ${lineStart}`} aria-hidden="true" />}
      <span
        className={`relative z-10 h-[7px] w-[7px] ${markerOffset} ${tone === "month" ? "bg-white/55" : "bg-brand-accent"}`}
        aria-hidden="true"
      />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function ReadLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 flex-col justify-center gap-1">
      <span className="font-sans text-base font-bold leading-5">{label} ↗</span>
      <span className="h-1 w-full bg-brand-accent transition-opacity group-hover:opacity-70" />
    </Link>
  )
}

export function BlogContent({ articles }: { articles: Article[] }) {
  const { locale, m } = useLocale()
  const copy = m.blog
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const filter = searchParams.get("category") || "all"
  const archive = searchParams.get("month")
  const queryParam = searchParams.get("q") || ""
  const requestedPage = Math.max(1, Number(searchParams.get("page") || "1") || 1)
  const [query, setQuery] = useState(queryParam)

  useEffect(() => {
    setQuery(queryParam)
  }, [queryParam])

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(updates)) {
      if (!value) params.delete(key)
      else params.set(key, value)
    }
    const next = params.toString()
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false })
  }

  function textFor(article: Article) {
    const translated = copy.posts[article.slug as keyof typeof copy.posts]
    const spanish = locale === "es"
    const title = spanish ? article.titleEs || translated?.title || article.title : article.title
    const lines = spanish
      ? article.titleLinesEs || translated?.lines || [title]
      : article.titleLines || [article.title]
    const excerpt = spanish ? article.excerptEs || translated?.excerpt || article.excerpt : article.excerpt
    const excerptLines = spanish
      ? article.excerptLinesEs || translated?.excerptLines || [excerpt]
      : article.excerptLines || [article.excerpt]
    const category =
      article.category in copy.filters
        ? copy.filters[article.category as keyof typeof copy.filters]
        : article.categoryLabel
    return { title, lines, excerpt, excerptLines, category }
  }

  const normalizedQuery = query.trim().toLowerCase()

  const matching = useMemo(() => {
    return articles.filter((article) => {
      const inCategory = filter === "all" || article.category === filter
      const text = textFor(article)
      const inSearch =
        normalizedQuery.length === 0 ||
        text.title.toLowerCase().includes(normalizedQuery) ||
        text.excerpt.toLowerCase().includes(normalizedQuery)
      return inCategory && inSearch
    })
    // locale changes the searchable titles
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articles, filter, normalizedQuery, locale])

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const article of articles) counts.set(article.category, (counts.get(article.category) || 0) + 1)
    return [...counts.entries()].map(([id, count]) => ({ id, count }))
  }, [articles])

  const archiveYears = articles.reduce<{ year: string; months: { key: string; count: number }[] }[]>((groups, article) => {
    const year = article.date.slice(0, 4)
    const key = article.date.slice(0, 7)
    let yearGroup = groups[groups.length - 1]
    if (yearGroup?.year !== year) {
      yearGroup = { year, months: [] }
      groups.push(yearGroup)
    }
    const current = yearGroup.months[yearGroup.months.length - 1]
    if (current?.key === key) current.count += 1
    else yearGroup.months.push({ key, count: 1 })
    return groups
  }, [])
  const visible = archive ? matching.filter((article) => article.date.startsWith(archive)) : matching
  const totalPages = Math.max(1, Math.ceil(visible.length / BLOG_PAGE_SIZE))
  const page = Math.min(requestedPage, totalPages)
  const pageItems = visible.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE)
  const groupedVisible = groupByYearMonth(pageItems)

  function categoryName(id: string) {
    if (id in copy.filters) return copy.filters[id as keyof typeof copy.filters]
    return articles.find((article) => article.category === id)?.categoryLabel || id
  }

  return (
    <main className="relative z-10">
      <div className="px-4 pt-4 sm:px-6 lg:px-12 lg:pt-[96px]">
        <div className="mt-5 lg:mt-6">
          <p className="font-sans text-xs font-medium tracking-[2.35px] sm:text-sm">{copy.eyebrow}</p>
          <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-heading text-[42px] font-extrabold leading-[0.95] tracking-[-1.6px] sm:text-[60px] lg:text-[82px] lg:leading-[0.94] lg:tracking-[-3.2px]">
          {copy.title.map((line, index) => (
            <span key={line} className="block">
              {index > 0 ? " " : null}
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-3 max-w-[40rem] font-serif text-[20px] leading-[1.45] sm:text-[22px] lg:text-[24px] lg:leading-[1.45]">
          {copy.intro[0]}
          {copy.intro[1]}
        </p>

      </div>

      <div className="px-4 pb-6 pt-8 sm:px-6 lg:pl-12 lg:pr-[200px] lg:pt-12">
        <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:gap-16">
          <div className="min-w-0 flex-1">
        {pageItems.length > 0 ? (
          <div>
            {groupedVisible.map((yearGroup, yearIndex) => (
              <section key={yearGroup.year} aria-labelledby={`blog-year-${yearGroup.year}`}>
                <TimelineItem tone="year">
                  <h2 id={`blog-year-${yearGroup.year}`} className="font-sans text-xs font-bold tracking-[2.4px]">
                    {yearGroup.year}
                  </h2>
                </TimelineItem>
                {yearGroup.months.map((monthGroup, monthIndex) => (
                  <section key={monthGroup.key} aria-labelledby={`blog-month-${monthGroup.key}`}>
                    <TimelineItem tone="month">
                      <h3
                        id={`blog-month-${monthGroup.key}`}
                        className="font-serif text-[22px] leading-7 tracking-[-0.2px] sm:text-[26px]"
                      >
                        {monthName(`${monthGroup.key}-01`, locale)}
                      </h3>
                    </TimelineItem>
                    <ol>
                      {monthGroup.articles.map((article, articleIndex) => {
                        const text = textFor(article)
                        const featured = article.featured
                        const last =
                          yearIndex === groupedVisible.length - 1 &&
                          monthIndex === yearGroup.months.length - 1 &&
                          articleIndex === monthGroup.articles.length - 1
                        return (
                          <li key={article.slug}>
                            <TimelineItem tone="post" last={last}>
                            <article>
                              {featured ? (
                                <p className="mb-2 font-sans text-[13px] font-bold tracking-[2.5px] text-brand-accent">
                                  {copy.featured}
                                </p>
                              ) : null}
                              <p className="font-serif text-[15px] leading-6 text-white/80">
                                <time dateTime={article.date}>{formatPostDate(article.date, locale)}</time>
                                {` · ${text.category} · ${article.minutes} ${copy.readTime}`}
                              </p>
                              <h4
                                className={
                                  featured
                                    ? "mt-3 font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.8px] sm:text-[42px] lg:text-[52px] lg:tracking-[-1.6px]"
                                    : "mt-2 font-heading text-[28px] font-extrabold leading-[1.08] tracking-[-0.6px] sm:text-[36px] sm:tracking-[-0.9px]"
                                }
                              >
                                <Link href={`/blog/${article.slug}`} className="transition-opacity hover:opacity-80">
                                  {featured
                                    ? text.lines.map((line, index) => (
                                        <span key={line} className="block">
                                          {index > 0 ? " " : null}
                                          {line}
                                        </span>
                                      ))
                                    : text.title}
                                </Link>
                              </h4>
                              <p
                                className={
                                  featured
                                    ? "mt-3 max-w-[40rem] font-serif text-[20px] leading-[1.45] sm:text-[22px]"
                                    : "mt-3 max-w-[40rem] font-serif text-[18px] leading-[1.45] sm:text-[20px]"
                                }
                              >
                                {featured
                                  ? text.excerptLines.map((line) => (
                                      <span key={line} className="lg:block">
                                        {line.endsWith(",") ? `${line} ` : line}
                                      </span>
                                    ))
                                  : text.excerpt}
                              </p>
                              <div className="mt-4">
                                <ReadLink href={`/blog/${article.slug}`} label={featured ? copy.readStory : copy.readMore} />
                              </div>
                            </article>
                            </TimelineItem>
                          </li>
                        )
                      })}
                    </ol>
                  </section>
                ))}
              </section>
            ))}
          </div>
        ) : (
          <p className="font-serif text-[23px] leading-7">{copy.empty}</p>
        )}
        {totalPages > 1 ? (
          <nav className="mt-16 flex flex-wrap items-center gap-6" aria-label={copy.pagination}>
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => updateParams({ page: page <= 2 ? null : String(page - 1) })}
              className="font-sans text-[15px] font-bold leading-6 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              {copy.previous}
            </button>
            <p className="font-serif text-[17px] leading-6">
              {copy.page} {page} / {totalPages}
            </p>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => updateParams({ page: String(page + 1) })}
              className="font-sans text-[15px] font-bold leading-6 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
            >
              {copy.next}
            </button>
          </nav>
        ) : null}
          </div>

          <aside className="w-full shrink-0 xl:sticky xl:top-28 xl:w-56">
            <form role="search" onSubmit={(event) => event.preventDefault()}>
              <label className="flex items-center gap-2 border border-white/25 bg-white/10 px-3 py-2.5 text-white">
                <img src="/icons/search.svg" alt="" width={22} height={22} />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => {
                    const value = event.target.value
                    setQuery(value)
                    updateParams({ q: value.trim() ? value : null, page: null })
                  }}
                  placeholder={copy.search}
                  aria-label={copy.searchLabel}
                  className="w-full bg-transparent font-serif text-[17px] leading-6 text-white placeholder:text-white/70 focus:outline-none"
                />
              </label>
            </form>

            <nav className="mt-8 hidden lg:block" aria-labelledby="blog-categories">
            <h2 id="blog-categories" className="font-sans text-xs font-bold tracking-[2.4px]">{copy.categories}</h2>
            <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <button
                  type="button"
                  aria-pressed={filter === "all"}
                  onClick={() => updateParams({ category: null, page: null })}
                  className="flex flex-col items-start gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                >
                  <span className={`whitespace-nowrap ${filter === "all" ? "font-sans text-[15px] font-bold leading-6" : "font-serif text-[17px] leading-6"}`}>
                    {copy.filters.all}
                  </span>
                  <span className={`h-1 w-full bg-brand-accent ${filter === "all" ? "opacity-100" : "opacity-0"}`} />
                </button>
              </li>
              {categories.map((item) => {
                const selected = filter === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => updateParams({ category: selected ? null : item.id, page: null })}
                      className="flex flex-col items-start gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                    >
                      <span className={`whitespace-nowrap ${selected ? "font-sans text-[15px] font-bold leading-6" : "font-serif text-[17px] leading-6"}`}>
                        {categoryName(item.id)}
                        <span className="text-white/70"> ({item.count})</span>
                      </span>
                      <span className={`h-1 w-full bg-brand-accent ${selected ? "opacity-100" : "opacity-0"}`} />
                    </button>
                  </li>
                )
              })}
            </ul>
            </nav>

            <nav className="mt-10 hidden lg:block" aria-labelledby="blog-archives">
            <h2 id="blog-archives" className="font-sans text-xs font-bold tracking-[2.4px]">{copy.archives}</h2>
            <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
            <div className="mt-5 flex flex-col gap-6">
              {archiveYears.map((yearGroup) => (
                <div key={yearGroup.year}>
                  <p className="font-sans text-xs font-bold tracking-[2.4px]">{yearGroup.year}</p>
                  <ul className="mt-3 flex flex-col gap-3">
                    {yearGroup.months.map((month) => {
                      const selected = archive === month.key
                      const label = monthName(`${month.key}-01`, locale)
                      return (
                        <li key={month.key}>
                          <button
                            type="button"
                            aria-pressed={selected}
                            aria-label={archiveTitle(`${month.key}-01`, locale)}
                            onClick={() => updateParams({ month: selected ? null : month.key, page: null })}
                            className="flex flex-col items-start gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                          >
                            <span className={`whitespace-nowrap ${selected ? "font-sans text-[15px] font-bold leading-6" : "font-serif text-[17px] leading-6"}`}>
                              {label}
                              <span className="text-white/70"> ({month.count})</span>
                            </span>
                            <span className={`h-1 w-full bg-brand-accent ${selected ? "opacity-100" : "opacity-0"}`} />
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
            </nav>
          </aside>
        </div>
      </div>

      <footer className="flex flex-col gap-4 px-4 pb-6 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-12">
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
      </footer>
    </main>
  )
}
