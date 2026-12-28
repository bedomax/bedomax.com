import { NextResponse } from "next/server"
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site"

const TO = CONTACT_EMAIL

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, max)
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  if (clean(body.company, 80)) {
    return NextResponse.json({ ok: true })
  }

  const name = clean(body.name, 120)
  const email = clean(body.email, 180)
  const message = clean(body.message, 5000)

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const origin = request.headers.get("origin") || SITE_URL
  const referer = request.headers.get("referer") || `${SITE_URL}/contact`

  const response = await fetch(`https://sendm8.com/f/${TO}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: origin,
      Referer: referer,
    },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `Contacto desde ${new URL(SITE_URL).host}: ${name}`,
      _replyto: email,
      _site: new URL(SITE_URL).host,
    }),
    signal: AbortSignal.timeout(15000),
  }).catch(() => null)

  if (!response) {
    return NextResponse.json({ ok: false }, { status: 502 })
  }

  const data = (await response.json().catch(() => null)) as { ok?: boolean } | null
  if (!response.ok || !data?.ok) {
    return NextResponse.json({ ok: false }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
