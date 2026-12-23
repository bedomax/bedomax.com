"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { LoadingPhoto } from "@/components/loading-photo"
import { useLocale } from "@/components/locale-provider"
import { formatPhotoDate, gallerySrc, getAdjacentPhotos, getPhotoById } from "@/lib/photography"

type PhotoLightboxProps = {
  photoId: string
  variant?: "modal" | "page"
  onClose?: () => void
  onPhotoChange?: (photoId: string) => void
}

export function PhotoLightbox({
  photoId,
  variant = "page",
  onClose,
  onPhotoChange,
}: PhotoLightboxProps) {
  const router = useRouter()
  const { locale, m } = useLocale()
  const copy = m.photography
  const photo = getPhotoById(photoId)
  const text = photo ? copy.photos[photo.id as keyof typeof copy.photos] : null
  const adjacent = photo ? getAdjacentPhotos(photo.id) : { previous: null, next: null }
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const isModal = variant === "modal"
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!photo) return
    const neighbors = [adjacent.previous, adjacent.next].filter(Boolean)
    const loaders = neighbors.flatMap((item) => {
      if (!item) return []
      return [gallerySrc(item.src), item.src].map((href) => {
        const image = new window.Image()
        image.src = href
        return image
      })
    })
    return () => {
      loaders.forEach((image) => {
        image.src = ""
      })
    }
  }, [adjacent.next, adjacent.previous, photo])

  useEffect(() => {
    if (!photo) return

    const previousOverflow = document.body.style.overflow
    if (isModal) {
      document.body.style.overflow = "hidden"
      closeRef.current?.focus()
    }

    function goTo(nextId: string | undefined) {
      if (!nextId) return
      if (onPhotoChange) onPhotoChange(nextId)
      else router.push(`/photography/${nextId}`)
    }

    function close() {
      if (onClose) onClose()
      else router.push("/photography")
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        close()
        return
      }
      if (event.key === "ArrowRight") {
        event.preventDefault()
        goTo(adjacent.next?.id)
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        goTo(adjacent.previous?.id)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [adjacent.next?.id, adjacent.previous?.id, isModal, onClose, onPhotoChange, photo, router])

  if (!photo || !text) return null

  const caption = (
    <>
      {photo.date ? (
        <>
          <time dateTime={photo.date}>{formatPhotoDate(photo.date, locale)}</time>
          {" — "}
        </>
      ) : null}
      {text.title}
    </>
  )

  const image = (
    <LoadingPhoto
      key={photo.id}
      src={photo.src}
      previewSrc={gallerySrc(photo.src)}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      className="mx-auto max-h-[78vh] w-full bg-transparent"
      imageClassName="object-contain"
      sizes="(max-width: 640px) 92vw, 80vw"
      priority
      loadingLabel={copy.loadingPhoto}
    />
  )

  if (isModal) {
    if (!mounted) return null

    return createPortal(
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1a3d] px-12 py-10 sm:px-16"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={onClose}
      >
        <button
          ref={closeRef}
          type="button"
          className="absolute right-4 top-4 z-20 font-sans text-sm tracking-[1.4px] text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:right-6 sm:top-6"
          onClick={(event) => {
            event.stopPropagation()
            onClose?.()
          }}
        >
          {copy.closePhoto}
        </button>

        {adjacent.previous ? (
          <button
            type="button"
            className="absolute left-1 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center font-sans text-3xl text-white/85 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:left-4"
            aria-label={copy.previousPhoto}
            onClick={(event) => {
              event.stopPropagation()
              onPhotoChange?.(adjacent.previous!.id)
            }}
          >
            ‹
          </button>
        ) : null}
        {adjacent.next ? (
          <button
            type="button"
            className="absolute right-1 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center font-sans text-3xl text-white/85 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:right-4"
            aria-label={copy.nextPhoto}
            onClick={(event) => {
              event.stopPropagation()
              onPhotoChange?.(adjacent.next!.id)
            }}
          >
            ›
          </button>
        ) : null}

        <figure
          className="flex max-h-full w-[min(1100px,calc(100vw-6rem))] flex-col items-center gap-3"
          onClick={(event) => event.stopPropagation()}
        >
          {image}
          <figcaption id={titleId} className="max-w-[36rem] text-center font-serif text-sm leading-5 text-white/85 sm:text-base">
            {caption}
          </figcaption>
        </figure>
      </div>,
      document.body,
    )
  }

  return (
    <div className="relative z-10 px-4 pb-10 pt-28 sm:px-6 lg:px-12 lg:pt-[160px]">
      <Link
        href="/photography"
        className="inline-flex flex-col gap-1 font-sans text-sm tracking-[1.2px] text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      >
        {copy.backToGallery}
        <span className="h-1 w-14 bg-brand-accent" aria-hidden="true" />
      </Link>

      <h1 className="mx-auto mt-6 max-w-[40rem] text-center font-heading text-[28px] font-extrabold leading-tight tracking-[-0.6px] text-white sm:text-[36px]">
        {text.seoTitle}
      </h1>

      <figure className="mx-auto mt-6 flex w-full max-w-full flex-col items-center gap-4 lg:max-w-[min(1100px,calc(100vw-11rem))]">
        {image}
        <figcaption className="max-w-[40rem] text-center font-serif text-base leading-6 text-white sm:text-lg">
          {caption}
        </figcaption>
      </figure>

      <nav className="mx-auto mt-8 flex w-full max-w-full items-center justify-between font-sans text-sm tracking-[1.2px] lg:max-w-[min(1100px,calc(100vw-11rem))]">
        {adjacent.previous ? (
          <Link
            href={`/photography/${adjacent.previous.id}`}
            className="text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
          >
            ← {copy.previousPhoto}
          </Link>
        ) : (
          <span />
        )}
        {adjacent.next ? (
          <Link
            href={`/photography/${adjacent.next.id}`}
            className="text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
          >
            {copy.nextPhoto} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  )
}
