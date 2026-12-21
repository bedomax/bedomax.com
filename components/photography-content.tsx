"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useLocale } from "@/components/locale-provider"

const filters = [{ id: "all" }, { id: "mountains" }, { id: "cities" }, { id: "everyday" }] as const

type FilterId = (typeof filters)[number]["id"]

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
]

type Photo = {
  id: string
  title: string
  label: string
  alt: string
  src: string
  width: number
  height: number
  category: Exclude<FilterId, "all">
}

const photos: Photo[] = [
  {
    id: "mountain-silence",
    title: "01 — Mountain silence",
    label: "LANDSCAPES",
    alt: "Two people walking across a snowy ridge toward a range of sharp, snow-covered peaks.",
    src: "/images/photo-mountain-silence.png",
    width: 948,
    height: 274,
    category: "mountains",
  },
  {
    id: "still-water",
    title: "02 — Still water",
    label: "LANDSCAPES",
    alt: "A turquoise alpine lake below rocky, snow-dusted peaks.",
    src: "/images/photo-still-water.png",
    width: 589,
    height: 290,
    category: "mountains",
  },
  {
    id: "city",
    title: "03 — The city slows down",
    label: "CITIES",
    alt: "A golden-hour avenue lined with stone buildings, with people walking toward a hill.",
    src: "/images/photo-city.png",
    width: 337,
    height: 290,
    category: "cities",
  },
  {
    id: "afternoon",
    title: "04 — Afternoon light",
    label: "EVERYDAY",
    alt: "Warm sunlight cutting across a textured terracotta wall and a stone step.",
    src: "/images/photo-afternoon.png",
    width: 464,
    height: 220,
    category: "everyday",
  },
  {
    id: "in-between",
    title: "05 — In between",
    label: "EVERYDAY",
    alt: "A person walking along a wet beach at sunset, with sea stacks on the horizon.",
    src: "/images/photo-in-between.png",
    width: 463,
    height: 220,
    category: "everyday",
  },
]

function PhotoFigure({ photo }: { photo: Photo }) {
  return (
    <figure className="min-w-0">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className="h-auto w-full"
        sizes="(min-width: 1024px) 948px, 100vw"
      />
      <figcaption className="mt-1 flex items-baseline justify-between gap-3 text-white">
        <span className="font-serif text-base leading-6">{photo.title}</span>
        <span className="shrink-0 font-sans text-xs tracking-[1.4px]">{photo.label}</span>
      </figcaption>
    </figure>
  )
}

export function PhotographyContent() {
  const { m } = useLocale()
  const copy = m.photography
  const [filter, setFilter] = useState<FilterId>("all")
  const localized = photos.map((photo) => {
    const text = copy.photos[photo.id as keyof typeof copy.photos]
    return { ...photo, title: text.title, label: text.label }
  })
  const [silence, water, city, afternoon, between] = localized
  return (
    <div className="relative z-10">
      <div className="px-4 pt-4 sm:px-6 lg:px-12 lg:pt-[96px]">
        <div>
          <p className="font-sans text-xs font-medium tracking-[2.35px] sm:text-sm">{copy.eyebrow}</p>
          <div className="mt-2 h-1 w-14 bg-brand-accent" aria-hidden="true" />
        </div>

        <h1 className="mt-4 font-heading text-[40px] font-extrabold leading-[0.9] tracking-[-1.6px] sm:text-[56px] lg:text-[78px] lg:leading-[68px] lg:tracking-[-3.6px]">
          {copy.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-1 font-serif text-[22px] leading-[1.25] tracking-[-0.3px] sm:text-[28px] lg:text-[32px] lg:leading-[40px] lg:tracking-[-0.45px]">
          {copy.intro}
        </p>

        <div className="mt-6 border-b border-white lg:mt-8">
          <div className="flex max-w-full flex-wrap gap-x-6 gap-y-3 sm:gap-x-10 lg:gap-x-12" role="tablist" aria-label={copy.filterLabel}>
            {filters.map((item) => {
              const selected = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(item.id)}
                  className="-mb-px flex flex-col items-start gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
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

      <div className="px-4 pb-2 pt-2 sm:px-6 lg:px-12">
        <p className="pb-3.5 pt-2 font-sans text-xs">{copy.note}</p>

        {filter === "all" ? (
          <div className="flex flex-col gap-4">
            <PhotoFigure photo={silence} />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,585fr)_minmax(0,337fr)] lg:gap-[22px]">
              <PhotoFigure photo={water} />
              <PhotoFigure photo={city} />
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-[22px]">
              <PhotoFigure photo={afternoon} />
              <PhotoFigure photo={between} />
            </div>
          </div>
        ) : (
          <div
            className={
              filter === "everyday"
                ? "grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-[22px]"
                : "flex flex-col gap-4"
            }
          >
            {localized
              .filter((photo) => photo.category === filter)
              .map((photo) => (
                <PhotoFigure key={photo.id} photo={photo} />
              ))}
          </div>
        )}
      </div>

      <section className="mt-8 flex flex-col gap-5 px-4 pb-8 sm:px-6 lg:px-12">
        <div>
          <p className="max-w-[920px] font-serif text-[22px] leading-[1.3] tracking-[-0.3px] sm:text-[28px] lg:text-[31px] lg:leading-[40px] lg:tracking-[-0.45px]">
            {copy.closing}
          </p>
          <a
            href="https://instagram.com/bedomax"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2 inline-flex flex-col gap-1"
          >
            <span className="font-sans text-base font-bold leading-5">{copy.instagram} ↗</span>
            <span className="h-1 w-[164px] bg-brand-accent transition-opacity group-hover:opacity-70" />
          </a>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-5">
            <Image
              src="/images/avatar.png"
              alt="Bedo Maximiliano Cáceres"
              width={44}
              height={44}
              className="size-11 rounded-full object-cover"
            />
            <span className="font-sans text-xs">@bedomax</span>
          </Link>
          <nav aria-label="Social links" className="flex gap-9 font-sans text-xs tracking-[1.45px]">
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
      </section>
    </div>
  )
}
