"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const selfies = [
  "/images/selfie-original.jpg",
  "/images/selfie-1.jpg",
  "/images/selfie-2.jpg",
  "/images/selfie-3.jpg",
  "/images/selfie-4.jpg",
  "/images/selfie-5.jpg",
] as const

type SelfieAvatarProps = {
  className?: string
  sizes?: string
}

export function SelfieAvatar({ className, sizes = "58px" }: SelfieAvatarProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || selfies.length < 2) return

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % selfies.length)
    }, 2800)

    return () => window.clearInterval(id)
  }, [])

  return (
    <span className={`relative inline-block overflow-hidden rounded-full border-2 border-white ${className ?? ""}`}>
      {selfies.map((src, photoIndex) => (
        <Image
          key={src}
          src={src}
          alt={photoIndex === 0 ? "Bedo Maximiliano Cáceres" : ""}
          fill
          sizes={sizes}
          className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            photoIndex === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </span>
  )
}
