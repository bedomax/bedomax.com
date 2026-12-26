"use client"

import { useEffect, useState } from "react"

export function BeliefRotator({ phrases }: { phrases: string[][] }) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(true)

  useEffect(() => {
    if (phrases.length < 2) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fade = reduce ? 0 : 320
    let fadeTimer = 0

    const id = window.setInterval(() => {
      setShown(false)
      fadeTimer = window.setTimeout(() => {
        setIndex((current) => (current + 1) % phrases.length)
        setShown(true)
      }, fade)
    }, 3800)

    return () => {
      window.clearInterval(id)
      window.clearTimeout(fadeTimer)
    }
  }, [phrases.length])

  const phrase = phrases[index] ?? []

  return (
    <h2
      aria-live="polite"
      className="mt-5 min-h-[7.2rem] font-heading text-[36px] font-extrabold leading-[0.98] tracking-[-1px] text-white sm:min-h-[8.5rem] sm:text-[48px] lg:min-h-[9.2rem] lg:text-[61px] lg:leading-[59px] lg:tracking-[-1.8px]"
    >
      <span className={`block transition-opacity duration-300 motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`}>
        {phrase.map((line, index) => (
          <span key={line} className="block">
            {index > 0 ? " " : null}
            {line}
          </span>
        ))}
      </span>
    </h2>
  )
}
