"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react"
import { LoadingPhoto } from "@/components/loading-photo"
import { useLocale } from "@/components/locale-provider"
import { PhotoLightbox } from "@/components/photo-lightbox"
import {
  formatPhotoDate,
  gallerySrc,
  PHOTO_PAGE_SIZE,
  photoFilters,
  type Photo,
  type PhotoFilter,
} from "@/lib/photography"

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/bedomax" },
  { name: "LINKEDIN", href: "https://www.linkedin.com/in/bedomax/" },
  { name: "INSTAGRAM", href: "https://instagram.com/bedomax" },
]

type PhotoPage = {
  photos: Photo[]
  total: number
  nextOffset: number | null
}

function photoIdFromPath(pathname: string) {
  const match = pathname.match(/^\/photography\/([^/]+)$/)
  return match?.[1] ?? null
}

function subscribeDesktopGallery(onStoreChange: () => void) {
  const media = window.matchMedia("(min-width: 1024px)")
  media.addEventListener("change", onStoreChange)
  return () => media.removeEventListener("change", onStoreChange)
}

function useDesktopGallery() {
  return useSyncExternalStore(
    subscribeDesktopGallery,
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  )
}

function PhotoFigure({
  photo,
  locale,
  priority,
  openLabel,
  loadingLabel,
  onOpen,
}: {
  photo: Photo
  locale: "en" | "es"
  priority: boolean
  openLabel: string
  loadingLabel: string
  onOpen: (photoId: string) => void
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onOpen(photo.id)
  }

  return (
    <figure className="min-w-0">
      <Link
        href={`/photography/${photo.id}`}
        aria-label={`${openLabel}: ${photo.title}`}
        onClick={handleClick}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      >
        <LoadingPhoto
          key={photo.id}
          src={gallerySrc(photo.src)}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority={priority}
          loadingLabel={loadingLabel}
        />
      </Link>
      <figcaption className="mt-1 text-white">
        <p className="font-serif text-base leading-6">
          {photo.date ? (
            <>
              <time dateTime={photo.date}>{formatPhotoDate(photo.date, locale)}</time>
              {" — "}
            </>
          ) : null}
          {photo.title}
        </p>
      </figcaption>
    </figure>
  )
}

export function PhotographyContent({ initialPage }: { initialPage: PhotoPage }) {
  const { locale, m } = useLocale()
  const copy = m.photography
  const [filter, setFilter] = useState<PhotoFilter>("all")
  const [items, setItems] = useState(initialPage.photos)
  const [nextOffset, setNextOffset] = useState(initialPage.nextOffset)
  const [loading, setLoading] = useState(false)
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const requestId = useRef(0)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const localize = useCallback(
    (photo: Photo) => {
      const text = copy.photos[photo.id as keyof typeof copy.photos]
      return { ...photo, title: text.title }
    },
    [copy.photos],
  )

  const loadPage = useCallback(
    async (nextFilter: PhotoFilter, offset: number, replace: boolean) => {
      const currentRequest = requestId.current + 1
      requestId.current = currentRequest
      setLoading(true)
      try {
        const response = await fetch(
          `/api/photography?filter=${nextFilter}&offset=${offset}&limit=${PHOTO_PAGE_SIZE}`,
        )
        if (!response.ok) return
        const page = (await response.json()) as PhotoPage
        if (requestId.current !== currentRequest) return
        setItems((current) => (replace ? page.photos : [...current, ...page.photos]))
        setNextOffset(page.nextOffset)
      } finally {
        if (requestId.current === currentRequest) setLoading(false)
      }
    },
    [],
  )

  const openPhoto = useCallback((photoId: string) => {
    lastTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setActivePhotoId(photoId)
    window.history.pushState({ ...window.history.state, photographyModal: true }, "", `/photography/${photoId}`)
  }, [])

  const showPhoto = useCallback((photoId: string) => {
    setActivePhotoId(photoId)
    window.history.replaceState({ ...window.history.state, photographyModal: true }, "", `/photography/${photoId}`)
  }, [])

  const closePhoto = useCallback(() => {
    setActivePhotoId(null)
    if (photoIdFromPath(window.location.pathname)) {
      window.history.replaceState({ ...window.history.state, photographyModal: false }, "", "/photography")
    }
    lastTriggerRef.current?.focus()
  }, [])

  useEffect(() => {
    function onPopState() {
      setActivePhotoId(photoIdFromPath(window.location.pathname))
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || nextOffset === null) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !loading) {
          void loadPage(filter, nextOffset, false)
        }
      },
      { rootMargin: "600px 0px" },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [filter, loadPage, loading, nextOffset])

  function changeFilter(nextFilter: PhotoFilter) {
    if (nextFilter === filter) return
    setFilter(nextFilter)
    setItems([])
    setNextOffset(0)
    setActivePhotoId(null)
    if (photoIdFromPath(window.location.pathname)) {
      window.history.replaceState({ ...window.history.state, photographyModal: false }, "", "/photography")
    }
    void loadPage(nextFilter, 0, true)
  }

  const visible = items.map(localize)
  const complete = nextOffset === null && !loading
  const desktopGallery = useDesktopGallery()
  const columns = desktopGallery
    ? [visible.filter((_, index) => index % 2 === 0), visible.filter((_, index) => index % 2 === 1)]
    : [visible]

  return (
    <div className="relative z-10">
      <div className="px-4 pt-4 sm:px-6 lg:px-12 lg:pt-[96px]">
        <div className="mt-5 lg:mt-6">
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
            {photoFilters.map((item) => {
              const selected = filter === item
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => changeFilter(item)}
                  className="-mb-px flex flex-col items-start gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                >
                  <span
                    className={
                      selected
                        ? "font-sans text-[15px] font-bold leading-6"
                        : "font-serif text-[15px] font-normal leading-6"
                    }
                  >
                    {copy.filters[item]}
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

        <div className={desktopGallery ? "grid grid-cols-2 gap-x-[22px]" : "flex flex-col gap-4"}>
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex min-w-0 flex-col gap-4 lg:gap-[22px]">
              {column.map((photo, index) => (
                <PhotoFigure
                  key={photo.id}
                  photo={photo}
                  locale={locale}
                  priority={desktopGallery ? columnIndex === 0 && index === 0 : index < 2}
                  openLabel={copy.openPhoto}
                  loadingLabel={copy.loadingPhoto}
                  onOpen={openPhoto}
                />
              ))}
            </div>
          ))}
        </div>

        <div ref={sentinelRef} className="h-8" aria-hidden="true" />
        {loading ? (
          <p className="pb-4 font-sans text-xs text-white/80" aria-live="polite">
            {copy.loadingMore}
          </p>
        ) : null}
      </div>

      {complete ? (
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
      ) : null}

      {activePhotoId ? (
        <PhotoLightbox
          photoId={activePhotoId}
          variant="modal"
          onClose={closePhoto}
          onPhotoChange={showPhoto}
        />
      ) : null}
    </div>
  )
}
