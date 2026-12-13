import { cookies } from "next/headers"

export type Locale = "en" | "es"

export function getLocale(): Locale {
  return cookies().get("locale")?.value === "es" ? "es" : "en"
}
