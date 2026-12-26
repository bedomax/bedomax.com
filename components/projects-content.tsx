"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useLocale } from "@/components/locale-provider"

const filters = [
  { id: "all" },
  { id: "legaltech" },
  { id: "agriculture" },
] as const

type FilterId = (typeof filters)[number]["id"]

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
]

function ProjectIndex({ number, label }: { number: string; label: string }) {
  return (
    <p className="flex items-center gap-2 text-xs leading-4 tracking-[1.6px]">
      <span className="font-sans font-bold tracking-[1.1px]">{number}</span>
      <span className="font-sans font-bold text-brand-accent">/</span>
      <span className="font-sans">{label}</span>
    </p>
  )
}

function ExploreLink({ href, label, external = false }: { href: string; label: string; external?: boolean }) {
  const className = "group inline-flex flex-col gap-1"
  const content = (
    <>
      <span className="font-sans text-base font-bold leading-5">{label} ↗</span>
      <span className="h-1 w-[60px] bg-brand-accent transition-opacity group-hover:opacity-70" />
    </>
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  )
}

export function ProjectsContent() {
  const { m } = useLocale()
  const copy = m.projects
  const [filter, setFilter] = useState<FilterId>("all")
  const showLexgo = filter === "all" || filter === "legaltech"
  const showAgrocertiva = filter === "all" || filter === "agriculture"
  const showAgrapp = filter === "all" || filter === "agriculture"

  return (
    <div className="relative z-10">
      <div className="px-4 pt-4 sm:px-6 lg:px-12 lg:pt-[104px]">
        <div className="mt-5 pb-4 lg:mt-6">
          <p className="font-sans text-xs font-medium tracking-[2.35px] sm:text-sm">{copy.eyebrow}</p>
          <div className="mt-2.5 h-1 w-14 bg-brand-accent" aria-hidden="true" />
        </div>

        <h1 className="font-heading text-[40px] font-extrabold leading-[0.92] tracking-[-1.6px] sm:text-[56px] lg:text-[78px] lg:leading-[70px] lg:tracking-[-3.6px]">
          {copy.title.map((line, index) => (
            <span key={line} className="block">
              {index > 0 ? " " : null}
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-2 max-w-[640px] font-serif text-[20px] leading-[1.15] tracking-[-0.3px] sm:text-[24px] lg:text-[29px] lg:leading-[32px] lg:tracking-[-0.45px]">
          <span className="lg:block">{copy.intro[0]}</span>
          <span className="lg:block">{copy.intro[1]}</span>
        </p>

        <div className="mt-8 max-w-full lg:mt-10">
          <div className="flex max-w-full flex-wrap gap-x-5 gap-y-3 sm:gap-x-8 lg:gap-x-10" role="tablist" aria-label={copy.filterLabel}>
            {filters.map((item) => {
              const selected = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(item.id)}
                  className="flex flex-col items-start gap-1 pb-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                >
                  <span
                    className={
                      selected
                        ? "font-sans text-[15px] font-bold leading-6"
                        : "font-serif text-[15px] font-normal leading-6"
                    }
                  >
                    {copy.filters[item.id]}
                  </span>
                  <span className={`h-1 w-full bg-brand-accent ${selected ? "opacity-100" : "opacity-0"}`} />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {showLexgo ? (
        <section id="lexgo" className="px-4 py-8 sm:px-6 lg:px-12 lg:py-8">
          <div className="flex min-w-0 flex-col gap-8 lg:flex-row lg:items-start lg:gap-6">
            <div className="min-w-0 lg:w-[356px] lg:shrink-0 lg:pt-2.5">
              <ProjectIndex number="01" label={copy.live} />
              <h2 className="mt-3 font-heading text-[36px] font-extrabold leading-[1.05] tracking-[-1px] sm:text-[44px] lg:text-[49px] lg:leading-[52px] lg:tracking-[-1.8px]">
                Lexgo
              </h2>
              <p className="mt-3 max-w-[360px] font-serif text-[20px] leading-[1.2] tracking-[-0.2px] lg:text-[25px] lg:leading-[29px]">
                {copy.lexgo.summary}
              </p>
              <p className="mt-4 font-sans text-xs tracking-[1.8px]">{copy.lexgo.meta}</p>
              <div className="mt-7">
                <ExploreLink href="https://lexgo.cl/" label={copy.explore} external />
              </div>
            </div>
            <Image
              src="/images/project-lexgo.jpg"
              alt="Lexgo, a legal workspace for signatures, contracts, and pending lawyer services."
              width={1024}
              height={682}
              className="h-auto w-full min-w-0 max-w-full rounded-lg lg:w-[646px] lg:max-w-none"
            />
          </div>
        </section>
      ) : null}

      {showAgrocertiva || showAgrapp ? (
        <section className="border-t border-white/40 px-4 py-6 sm:px-6 lg:px-12 lg:py-6">
          <div className="grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-[1fr_1px_1fr] lg:gap-8">
            {showAgrocertiva ? (
              <article id="agrocertiva" className="min-w-0">
                <Image
                  src="/images/project-agrocertiva.jpg"
                  alt="Agrocertiva, a certification dashboard with organic progress, pending inspections, and an AI assistant."
                  width={1024}
                  height={682}
                  className="mb-3 h-auto w-full min-w-0 max-w-full rounded-lg"
                />
                <ProjectIndex number="02" label={copy.agent} />
                <h2 className="mt-1 font-heading text-[32px] font-bold leading-none sm:text-[40px]">Agrocertiva</h2>
                <p className="mt-1 font-serif text-[20px] leading-[26px] tracking-[-0.15px] lg:text-[23px]">
                  {copy.agrocertiva.summary}
                </p>
                <p className="mt-2 font-sans text-xs tracking-[1.65px]">{copy.agrocertiva.meta}</p>
                <div className="mt-1">
                  <ExploreLink href="https://agrocertiva.com/" label={copy.explore} external />
                </div>
              </article>
            ) : (
              <div className="hidden lg:block" />
            )}

            {showAgrocertiva && showAgrapp ? <div className="hidden bg-white/40 lg:block" aria-hidden="true" /> : null}

            {showAgrapp ? (
              <article id="agrapp" className="min-w-0">
                <Image
                  src="/images/project-agrapp.jpg"
                  alt="Agrapp, a field notebook calendar of agricultural work, supplies, and invoices."
                  width={1024}
                  height={682}
                  className="mb-3 h-auto w-full min-w-0 max-w-full rounded-lg"
                />
                <ProjectIndex number="03" label={copy.field} />
                <h2 className="mt-1 font-heading text-[32px] font-bold leading-none sm:text-[40px]">Agrapp</h2>
                <p className="mt-1 font-serif text-[20px] leading-[26px] tracking-[-0.15px] lg:text-[23px]">
                  {copy.agrapp.summary}
                </p>
                <p className="mt-2 font-sans text-xs tracking-[1.65px]">{copy.agrapp.meta}</p>
                <div className="mt-1">
                  <ExploreLink href="https://agrapp.cl/" label={copy.explore} external />
                </div>
              </article>
            ) : (
              <div className="hidden lg:block" />
            )}
          </div>
        </section>
      ) : null}

      <section className="border-t border-white/40 px-4 py-6 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-heading text-[32px] font-extrabold leading-[1.1] tracking-[-1px] sm:text-[40px] lg:text-[45px] lg:leading-[54px] lg:tracking-[-1.65px]">
            {copy.cta}
          </h2>
          <Link href="/contact" className="group inline-flex w-fit flex-col gap-1 self-start">
            <span className="font-sans text-[19px] font-bold leading-[23px]">{copy.talk} ↗</span>
            <span className="h-1 w-full bg-brand-accent transition-opacity group-hover:opacity-70" />
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-5">
            <Image
              src="/images/avatar.png"
              alt="Bedo Maximiliano Cáceres Bernal"
              width={44}
              height={44}
              className="size-11 rounded-full object-cover"
            />
            <span className="font-sans text-xs text-white">@bedomax</span>
          </Link>
          <nav aria-label="Social links" className="flex gap-9 font-sans text-xs tracking-[1.45px]">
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
      </section>
    </div>
  )
}
