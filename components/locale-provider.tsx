"use client"

import { createContext, useContext } from "react"
import { useRouter } from "next/navigation"
import type { Locale } from "@/lib/locale"
import { messages, type Dictionary } from "@/lib/messages"

const LocaleContext = createContext<{ locale: Locale; m: Dictionary; setLocale: (locale: Locale) => void } | null>(null)

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const router = useRouter()

  function setLocale(next: Locale) {
    document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`
    router.refresh()
  }

  return <LocaleContext.Provider value={{ locale, m: messages(locale), setLocale }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider")
  }
  return value
}
