"use client"

import { useEffect, useRef, useState } from "react"

type LoadingPhotoProps = {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  imageClassName?: string
  sizes?: string
  priority?: boolean
  loadingLabel: string
  previewSrc?: string
}

export function LoadingPhoto({
  src,
  alt,
  width,
  height,
  className,
  imageClassName = "object-cover",
  priority = false,
  loadingLabel,
  previewSrc,
}: LoadingPhotoProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(false)
    const image = imageRef.current
    if (image?.complete && image.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [src])

  return (
    <span
      className={`relative block w-full overflow-hidden bg-[#0d348f] ${className ?? ""}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {previewSrc && previewSrc !== src && !loaded ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={previewSrc}
          alt=""
          className={`absolute inset-0 h-full w-full ${imageClassName}`}
          aria-hidden="true"
        />
      ) : null}

      {/* Native img lets progressive JPEGs paint while the file is still downloading. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`absolute inset-0 h-full w-full ${imageClassName}`}
        onLoad={() => setLoaded(true)}
      />

      {!loaded ? (
        <span className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0d348f]/55 px-6" aria-live="polite">
          <span
            className="size-8 animate-spin rounded-full border-2 border-white/30 border-t-white"
            aria-hidden="true"
          />
          <span className="h-1 w-full max-w-[220px] overflow-hidden rounded-full bg-white/20">
            <span className="block h-full w-1/3 animate-pulse rounded-full bg-brand-accent" />
          </span>
          <span className="sr-only">{loadingLabel}</span>
        </span>
      ) : null}
    </span>
  )
}
