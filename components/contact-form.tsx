"use client"

import { FormEvent, useState } from "react"
import { useLocale } from "@/components/locale-provider"

const fieldClass =
  "w-full border-b border-white bg-transparent py-2 font-serif text-[17px] leading-6 text-white placeholder:text-white/80 focus:border-brand-accent focus:outline-none"

export function ContactForm() {
  const { m } = useLocale()
  const copy = m.contact
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus("sending")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          message: String(data.get("message") || ""),
          company: String(data.get("company") || ""),
        }),
      })
      const result = (await response.json()) as { ok?: boolean }
      if (!response.ok || !result.ok) {
        setStatus("error")
        return
      }
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-6 max-w-[460px]" role="status" aria-live="polite">
        <p className="font-heading text-[32px] font-extrabold leading-none tracking-[-0.8px] sm:text-[40px]">
          {copy.sentTitle}
        </p>
        <div className="mt-3 h-1 w-14 bg-brand-accent" aria-hidden="true" />
        <p className="mt-4 font-serif text-[20px] leading-7 sm:text-[22px]">{copy.sent}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-[460px]">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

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
        disabled={status === "sending"}
        className="mt-5 bg-brand-accent px-4 py-2.5 font-sans text-[15px] font-bold text-brand-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60"
      >
        {status === "sending" ? copy.sending : `${copy.send} ↗`}
      </button>
      <p className="mt-3 font-serif text-[15px] leading-6" role={status === "error" ? "alert" : undefined}>
        {status === "error" ? copy.error : copy.reply}
      </p>
    </form>
  )
}
