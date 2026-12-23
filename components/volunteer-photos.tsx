"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState } from "react"
import { LoadingPhoto } from "@/components/loading-photo"
import { useLocale } from "@/components/locale-provider"

function volunteerPreviewSrc(src: string) {
  return src.replace("/images/volunteer-", "/images/volunteer-preview/volunteer-")
}

const photos = [
  {
    id: "library",
    src: "/images/volunteer-library.jpg",
    width: 1800,
    height: 1012,
    collage: "col-span-2 row-span-2 col-start-1 row-start-1 md:col-start-1 md:row-start-1",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "baking",
    src: "/images/volunteer-baking.jpg",
    width: 1350,
    height: 1800,
    collage: "row-span-2 col-start-1 row-start-3 md:col-start-3 md:row-start-1",
    sizes: "(min-width: 768px) 134px, 46vw",
  },
  {
    id: "open-arms",
    src: "/images/volunteer-open-arms.jpg",
    width: 1350,
    height: 1800,
    collage: "row-span-2 col-start-2 row-start-3 md:col-start-4 md:row-start-1",
    sizes: "(min-width: 768px) 134px, 46vw",
  },
  {
    id: "projector",
    src: "/images/volunteer-projector.jpg",
    width: 1800,
    height: 1350,
    collage: "col-span-2 col-start-1 row-start-5 md:col-start-1 md:row-start-3",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "group",
    src: "/images/volunteer-group.jpg",
    width: 1280,
    height: 853,
    collage: "col-start-1 row-start-6 md:col-start-3 md:row-start-3",
    sizes: "(min-width: 768px) 134px, 46vw",
  },
  {
    id: "classroom",
    src: "/images/volunteer-classroom.jpg",
    width: 1024,
    height: 683,
    collage: "col-start-2 row-start-6 md:col-start-4 md:row-start-3",
    sizes: "(min-width: 768px) 134px, 46vw",
  },
  {
    id: "circus",
    src: "/images/volunteer-circus.jpg",
    width: 1440,
    height: 1800,
    collage: "row-span-2 col-start-1 row-start-7 md:col-start-1 md:row-start-4",
    sizes: "(min-width: 768px) 134px, 46vw",
  },
  {
    id: "nursing-home",
    src: "/images/volunteer-nursing-home.jpg",
    width: 1024,
    height: 576,
    collage: "col-span-2 row-span-2 col-start-1 row-start-9 md:col-start-2 md:row-start-4",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "mujica",
    src: "/images/volunteer-mujica.jpg",
    width: 1800,
    height: 1350,
    collage: "row-span-2 col-start-2 row-start-7 md:col-start-4 md:row-start-4",
    sizes: "(min-width: 768px) 134px, 46vw",
  },
  {
    id: "lumber",
    src: "/images/volunteer-lumber.jpg",
    width: 1800,
    height: 1350,
    collage: "col-span-2 row-span-2 col-start-1 row-start-11 md:col-start-1 md:row-start-6",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "formation",
    src: "/images/volunteer-formation.jpg",
    width: 1800,
    height: 1350,
    collage: "col-span-2 row-span-2 col-start-1 row-start-13 md:col-start-3 md:row-start-6",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "techo-camp",
    src: "/images/volunteer-techo-camp.jpg",
    width: 1800,
    height: 1350,
    collage: "col-span-2 row-span-2 col-start-1 row-start-15 md:col-start-1 md:row-start-8",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "last-nail",
    src: "/images/volunteer-floor-nail.jpg",
    width: 1350,
    height: 1800,
    collage: "col-span-2 row-span-2 col-start-1 row-start-17 md:col-start-3 md:row-start-8",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "stallman",
    src: "/images/volunteer-stallman.jpg",
    width: 612,
    height: 453,
    collage: "col-span-2 row-span-2 col-start-1 row-start-19 md:col-span-2 md:col-start-1 md:row-start-10 md:row-span-2",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
  {
    id: "diabolo",
    src: "/images/volunteer-cheveramas-diabolo.jpg",
    width: 1024,
    height: 682,
    collage: "col-span-2 row-span-2 col-start-1 row-start-21 md:col-span-2 md:col-start-3 md:row-start-10 md:row-span-2",
    sizes: "(min-width: 768px) 276px, 92vw",
  },
] as const

type PhotoId = (typeof photos)[number]["id"]

export function VolunteerPhotos() {
  const { m } = useLocale()
  const copy = m.about.volunteerGallery
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const titleId = useId()
  const isOpen = activeIndex !== null
  const activePhoto = activeIndex === null ? null : photos[activeIndex]
  const activeCopy = activePhoto ? copy.photos[activePhoto.id as PhotoId] : null

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null)
        return
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current === null ? current : (current + 1) % photos.length))
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current === null ? current : (current - 1 + photos.length) % photos.length))
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      lastTriggerRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (activeIndex === null) return
    const neighbors = [
      photos[(activeIndex + 1) % photos.length],
      photos[(activeIndex - 1 + photos.length) % photos.length],
    ]
    const loaders = neighbors.flatMap((photo) =>
      [volunteerPreviewSrc(photo.src), photo.src].map((href) => {
        const image = new window.Image()
        image.src = href
        return image
      }),
    )
    return () => {
      loaders.forEach((image) => {
        image.src = ""
      })
    }
  }, [activeIndex])

  return (
    <>
      <ul className="mt-2 ml-auto grid w-full max-w-[560px] grid-cols-2 auto-rows-[18vw] gap-1.5 sm:auto-rows-[14vw] md:grid-cols-4 md:auto-rows-[68px] md:gap-1.5">
        {photos.map((photo, index) => {
          const item = copy.photos[photo.id]
          return (
            <li key={photo.id} className={photo.collage}>
              <button
                type="button"
                className="relative block h-full w-full overflow-hidden rounded-[2px] ring-1 ring-white/20 transition hover:ring-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                aria-label={`${copy.open}: ${item.caption}`}
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget
                  setActiveIndex(index)
                }}
              >
                <Image
                  src={photo.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes={photo.sizes}
                />
              </button>
            </li>
          )
        })}
      </ul>

      {activePhoto && activeCopy ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1a3d] px-12 py-10 sm:px-16"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setActiveIndex(null)}
        >
          <button
            ref={closeRef}
            type="button"
            className="absolute right-4 top-4 z-20 font-sans text-sm tracking-[1.4px] text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:right-6 sm:top-6"
            onClick={() => setActiveIndex(null)}
          >
            {copy.close}
          </button>

          {photos.length > 1 ? (
            <>
              <button
                type="button"
                className="absolute left-1 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center font-sans text-3xl text-white/85 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:left-4"
                aria-label={copy.previous}
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveIndex((current) => (current === null ? current : (current - 1 + photos.length) % photos.length))
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="absolute right-1 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center font-sans text-3xl text-white/85 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:right-4"
                aria-label={copy.next}
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveIndex((current) => (current === null ? current : (current + 1) % photos.length))
                }}
              >
                ›
              </button>
            </>
          ) : null}

          <figure
            className="flex max-h-full w-[min(1100px,calc(100vw-6rem))] flex-col items-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <LoadingPhoto
              key={activePhoto.id}
              src={activePhoto.src}
              previewSrc={volunteerPreviewSrc(activePhoto.src)}
              alt={activeCopy.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              className="max-h-[78vh] bg-transparent"
              imageClassName="object-contain"
              loadingLabel={copy.loading}
            />
            <figcaption id={titleId} className="max-w-[36rem] text-center font-serif text-sm leading-5 text-white/85 sm:text-base">
              {activeCopy.caption}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  )
}
