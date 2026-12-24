"use client"

import { useEffect, useState } from "react"
import { useLocale } from "@/components/locale-provider"

function likeKey(slug: string) {
  return `blog-like:${slug}`
}

export function BlogActions({ slug, title }: { slug: string; title: string }) {
  const { m } = useLocale()
  const copy = m.blog
  const [count, setCount] = useState(0)
  const [liked, setLiked] = useState(false)
  const [shareLabel, setShareLabel] = useState(copy.share)

  useEffect(() => {
    setLiked(window.localStorage.getItem(likeKey(slug)) === "1")
    setShareLabel(copy.share)
    fetch(`/api/blog/likes?slug=${encodeURIComponent(slug)}`)
      .then((response) => response.json())
      .then((data: { ok?: boolean; count?: number }) => {
        if (data.ok && typeof data.count === "number") setCount(data.count)
      })
      .catch(() => undefined)
  }, [slug, copy.share])

  async function toggleLike() {
    const nextLiked = !liked
    setLiked(nextLiked)
    setCount((current) => Math.max(0, current + (nextLiked ? 1 : -1)))
    window.localStorage.setItem(likeKey(slug), nextLiked ? "1" : "0")

    try {
      const response = await fetch("/api/blog/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, liked: nextLiked }),
      })
      const data = (await response.json()) as { ok?: boolean; count?: number }
      if (data.ok && typeof data.count === "number") setCount(data.count)
    } catch {
      // Keep the local like if the count cannot be saved.
    }
  }

  async function sharePost() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return
    }

    try {
      await navigator.clipboard.writeText(url)
      setShareLabel(copy.copied)
      window.setTimeout(() => setShareLabel(copy.share), 2000)
    } catch {
      setShareLabel(copy.share)
    }
  }

  return (
    <div className="mt-10 flex max-w-[52rem] flex-wrap items-center gap-8">
      <button
        type="button"
        aria-pressed={liked}
        onClick={toggleLike}
        className="inline-flex flex-col gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      >
        <span className="font-sans text-[15px] font-bold leading-5">
          {liked ? copy.liked : copy.like}
          {count > 0 ? ` · ${count}` : ""}
        </span>
        <span className={`h-1 w-full bg-brand-accent ${liked ? "opacity-100" : "opacity-70"}`} />
      </button>
      <button
        type="button"
        onClick={sharePost}
        className="inline-flex flex-col gap-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      >
        <span className="font-sans text-[15px] font-bold leading-5">{shareLabel}</span>
        <span className="h-1 w-full bg-brand-accent opacity-70" />
      </button>
    </div>
  )
}
