"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { useLocale } from "@/components/locale-provider"
import type { Locale } from "@/lib/locale"
import { SITE_HANDLE } from "@/lib/site"

const navHrefs = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "photography", href: "/photography" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
] as const

const blogCategoryIds = ["building", "technology", "life"] as const

type HeaderProps = {
  overlay?: boolean
}

function isCurrent(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href))
}

function LanguageSwitch() {
  const { locale, setLocale, m } = useLocale()
  return (
    <div className="flex gap-3" role="group" aria-label={m.nav.language}>
      {(["en", "es"] as const).map((code) => {
        const selected = locale === code
        return (
          <button
            key={code}
            type="button"
            aria-pressed={selected}
            onClick={() => setLocale(code as Locale)}
            className="flex min-h-11 min-w-11 flex-col items-end justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
          >
            <span className="flex flex-col items-end">
              <span className={`font-sans text-xs tracking-[1.6px] ${selected ? "text-white" : "text-white/50"}`}>
                {code.toUpperCase()}
              </span>
              <span className={`mt-1 h-0.5 w-full bg-brand-accent ${selected ? "opacity-100" : "opacity-0"}`} />
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function Header({ overlay = false }: HeaderProps) {
  const pathname = usePathname()
  const { m } = useLocale()
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState<string | null>(null)
  const navItems = navHrefs.map((item) => ({ ...item, name: m.nav[item.key] }))
  const blogCategories = blogCategoryIds.map((id) => ({
    id,
    href: `/blog?category=${id}`,
    name: m.blog.filters[id],
  }))

  useEffect(() => {
    setOpen(false)
    setCategory(new URLSearchParams(window.location.search).get("category"))
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={`z-50 flex items-start justify-between gap-4 px-4 pt-6 sm:px-6 sm:pt-8 md:px-14 ${
        overlay
          ? "relative lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:py-0 lg:pl-[70px] lg:pr-[61px] lg:pt-[31px]"
          : "relative"
      }`}
    >
      <Link href="/" className="relative z-50 flex min-h-11 shrink-0 items-end gap-[3px] lg:pointer-events-auto">
        <Image
          src="/images/logo-icon.svg"
          alt="Bedomax logo"
          width={59}
          height={46}
          priority
          className="h-9 w-auto sm:h-[46px]"
        />
        <span className="text-sm text-white/[0.86]">{SITE_HANDLE}</span>
      </Link>

      <div className="hidden flex-col items-end lg:pointer-events-auto lg:flex">
      <nav aria-label="Main navigation" className="flex flex-col items-end gap-y-[15px] pt-5">
        {navItems.map((item, index) => {
          const isActive = isCurrent(pathname, item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`group relative text-right font-sans text-sm font-medium leading-[18px] tracking-[2px] text-white transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent ${
                index === 0 ? "mb-1.5" : ""
              }`}
            >
              {item.name}
              <span
                className={`absolute right-0 top-full mt-1 h-1 w-24 bg-brand-accent transition-opacity ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                }`}
              />
            </Link>
          )
        })}
      </nav>
      <div className="mt-5">
        <LanguageSwitch />
      </div>
      </div>

      <div className="relative z-50 flex items-center gap-3 lg:pointer-events-auto lg:hidden">
        <LanguageSwitch />
      <button
        type="button"
        className="relative z-50 flex h-11 w-11 items-center justify-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => {
          setCategory(new URLSearchParams(window.location.search).get("category"))
          setOpen((value) => !value)
        }}
      >
        <span className="sr-only">{open ? m.nav.close : m.nav.open}</span>
        <span className="flex w-6 flex-col gap-1.5" aria-hidden="true">
          <span className={`h-0.5 w-full bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-full bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-full bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </span>
      </button>
      </div>

      {open ? (
        <div id="mobile-navigation" className="fixed inset-0 z-40 bg-brand-500 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col items-end gap-2 px-6 pt-28">
            {navItems.map((item) => {
              const isActive = isCurrent(pathname, item.href)
              return (
                <div key={item.name} className="flex flex-col items-end">
                  <Link
                    href={item.href}
                    aria-current={isActive && !(item.key === "blog" && category) ? "page" : undefined}
                    className="group relative inline-flex min-h-11 items-center py-2 text-right font-sans text-sm font-medium tracking-[2px] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                    onClick={() => setOpen(false)}
                  >
                    {item.name}
                    <span
                      className={`absolute bottom-1 right-0 h-1 w-16 bg-brand-accent ${
                        isActive && !(item.key === "blog" && category) ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                  {item.key === "blog" ? (
                    <div className="mb-1 flex flex-col items-end gap-1">
                      {blogCategories.map((entry) => {
                        const selected = pathname.startsWith("/blog") && category === entry.id
                        return (
                          <Link
                            key={entry.id}
                            href={entry.href}
                            aria-current={selected ? "page" : undefined}
                            className="group relative inline-flex min-h-11 min-w-11 items-center justify-end py-1 text-right font-sans text-xs font-medium tracking-[1.6px] text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                            onClick={() => setOpen(false)}
                          >
                            {entry.name}
                            <span
                              className={`absolute bottom-0 right-0 h-0.5 w-10 bg-brand-accent ${
                                selected ? "opacity-100" : "opacity-0"
                              }`}
                            />
                          </Link>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              )
            })}
            <div className="mt-6">
              <LanguageSwitch />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
