"use client"

import { FormEvent, useState } from "react"
import { useLocale } from "@/components/locale-provider"

const fieldClass =
  "w-full border-b border-white bg-transparent py-2 font-serif text-[17px] leading-6 text-white placeholder:text-white/80 focus:border-brand-accent focus:outline-none"

export function ContactForm() {
  const { m } = useLocale()
  const copy = m.contact
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const message = String(data.get("message") || "").trim()
    const body = `${message}\n\n— ${name}\n${email}`
    const href = `mailto:i@bedomax.com?subject=${encodeURIComponent(`Note from ${name}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
    window.location.href = href
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-[460px]">
      <div>
        <label htmlFor="name" className="font-sans text-[13px] leading-5">
          {copy.name}
        </label>
        <input id="name" name="name" type="text" required autoComplete="name" placeholder={copy.namePlaceholder} className={fieldClass} />
      </div>

      <div className="mt-5">
        <label htmlFor="email" className="font-sans text-[13px] leading-5">
          {copy.emailField}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
          className={fieldClass}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="font-sans text-[13px] leading-5">
          {copy.mind}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={copy.mindPlaceholder}
          className="mt-2 w-full resize-y border border-white bg-transparent px-3 py-3 font-serif text-[17px] leading-6 text-white placeholder:text-white/80 focus:border-brand-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-5 bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        {copy.send} ↗
      </button>
      <p className="mt-3 font-serif text-[15px] leading-6">{sent ? copy.sent : copy.reply}</p>
    </form>
  )
}
