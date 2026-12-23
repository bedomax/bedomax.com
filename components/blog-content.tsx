"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useLocale } from "@/components/locale-provider"
import type { BlogListItem } from "@/lib/blog"

type Article = BlogListItem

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

function ReadLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group inline-flex flex-col gap-1">
      <span className="font-sans text-base font-bold leading-5">{label} ↗</span>
      <span className="h-1 w-full bg-brand-accent transition-opacity group-hover:opacity-70" />
    </Link>
  )
}

export function BlogContent({ articles }: { articles: Article[] }) {
  const { locale, m } = useLocale()
  const copy = m.blog
  const [filter, setFilter] = useState("all")
  const [query, setQuery] = useState("")
  const [archive, setArchive] = useState<string | null>(null)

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
  const groupedVisible = groupByYearMonth(visible)

  function categoryName(id: string) {
    if (id in copy.filters) return copy.filters[id as keyof typeof copy.filters]
    return articles.find((article) => article.category === id)?.categoryLabel || id
  }

  return (
    <main className="relative z-10">
      <div className="px-4 pt-4 sm:px-6 lg:px-12 lg:pt-[112px]">
        <h1 className="mt-5 font-heading text-[42px] font-extrabold leading-[0.88] tracking-[-1.8px] sm:text-[60px] lg:mt-6 lg:text-[82px] lg:leading-[70px] lg:tracking-[-3.8px]">
          {copy.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-2 max-w-[640px] font-serif text-[22px] leading-[1.15] tracking-[-0.3px] sm:text-[28px] lg:text-[32px] lg:leading-[36px] lg:tracking-[-0.45px]">
          <span className="lg:block">{copy.intro[0]}</span>
          <span className="lg:block">{copy.intro[1]}</span>
        </p>

      </div>

      <div className="px-4 pb-6 pt-4 sm:px-6 lg:pl-12 lg:pr-[200px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="min-w-0 flex-1">
        {visible.length > 0 ? (
          <div className="flex flex-col gap-12">
            {groupedVisible.map((yearGroup) => (
              <section key={yearGroup.year} aria-labelledby={`blog-year-${yearGroup.year}`}>
                <h2
                  id={`blog-year-${yearGroup.year}`}
                  className="font-sans text-xs font-bold tracking-[2.4px]"
                >
                  {yearGroup.year}
                </h2>
                <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
                <div className="mt-8 flex flex-col gap-10">
                  {yearGroup.months.map((monthGroup) => (
                    <section key={monthGroup.key} aria-labelledby={`blog-month-${monthGroup.key}`}>
                      <h3
                        id={`blog-month-${monthGroup.key}`}
                        className="mb-6 font-serif text-[22px] leading-7 tracking-[-0.2px] sm:text-[26px]"
                      >
                        {monthName(`${monthGroup.key}-01`, locale)}
                      </h3>
                      <div className="flex flex-col gap-10">
                        {monthGroup.articles.map((article) => {
                          const text = textFor(article)
                          const featured = article.featured
                          return (
                            <article key={article.slug}>
                              {featured ? (
                                <p className="mb-2 font-sans text-[13px] font-bold tracking-[2.5px] text-brand-accent">
                                  {copy.featured}
                                </p>
                              ) : null}
                              <p className="font-sans text-xs tracking-[1.4px]">
                                <time dateTime={article.date}>{formatPostDate(article.date, locale)}</time>
                                {` · ${text.category} · ${article.minutes} ${copy.readTime}`}
                              </p>
                              <h4
                                className={
                                  featured
                                    ? "mt-1.5 font-heading text-[32px] font-extrabold leading-[1.05] tracking-[-0.8px] sm:text-[40px] lg:text-[51px] lg:leading-[49px] lg:tracking-[-1.85px]"
                                    : "mt-1.5 font-heading text-[26px] font-extrabold leading-[1.15] tracking-[-0.5px] sm:text-[32px] sm:leading-[37px] sm:tracking-[-0.75px]"
                                }
                              >
                                <Link href={`/blog/${article.slug}`} className="transition-opacity hover:opacity-80">
                                  {featured
                                    ? text.lines.map((line) => (
                                        <span key={line} className="block">
                                          {line}
                                        </span>
                                      ))
                                    : text.title}
                                </Link>
                              </h4>
                              <p
                                className={
                                  featured
                                    ? "mt-1.5 max-w-[820px] font-serif text-[20px] leading-[1.2] tracking-[-0.2px] sm:text-[23px] lg:text-[27px] lg:leading-[31px] lg:tracking-[-0.32px]"
                                    : "mt-1.5 font-serif text-[18px] leading-[1.25] sm:text-[23px] sm:leading-[28px] sm:tracking-[-0.12px]"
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
                              <div className="mt-2">
                                <ReadLink href={`/blog/${article.slug}`} label={featured ? copy.readStory : copy.readMore} />
                              </div>
                            </article>
                          )
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="font-serif text-[23px] leading-7">{copy.empty}</p>
        )}
          </div>

          <aside className="w-full shrink-0 max-lg:order-first lg:sticky lg:top-28 lg:w-56">
            <form role="search" onSubmit={(event) => event.preventDefault()}>
              <label className="flex items-center gap-2 text-white">
                <img src="/icons/search.svg" alt="" width={22} height={22} />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={copy.search}
                  aria-label={copy.searchLabel}
                  className="w-full bg-transparent font-serif text-[17px] leading-6 text-white placeholder:text-white focus:outline-none"
                />
              </label>
            </form>

            <nav className="mt-8" aria-labelledby="blog-categories">
            <h2 id="blog-categories" className="font-sans text-xs font-bold tracking-[2.4px]">{copy.categories}</h2>
            <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <button
                  type="button"
                  aria-pressed={filter === "all"}
                  onClick={() => setFilter("all")}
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
                      onClick={() => setFilter(selected ? "all" : item.id)}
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

            <nav className="mt-10" aria-labelledby="blog-archives">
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
                            onClick={() => setArchive(selected ? null : month.key)}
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
      </footer>
    </main>
  )
}
