import { NextResponse } from "next/server"
import { getPostBySlug } from "@/lib/blog"
import { getLikeCount, setLikeCount } from "@/lib/blog-likes"

const slugPattern = /^[a-z0-9-]+$/

async function publishedSlug(value: unknown) {
  if (typeof value !== "string" || !slugPattern.test(value)) return null
  const post = await getPostBySlug(value)
  return post ? value : null
}

export async function GET(request: Request) {
  const slug = await publishedSlug(new URL(request.url).searchParams.get("slug"))
  if (!slug) return NextResponse.json({ ok: false }, { status: 400 })
  return NextResponse.json({ ok: true, count: getLikeCount(slug) })
}

export async function POST(request: Request) {
  let body: { slug?: unknown; liked?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const slug = await publishedSlug(body.slug)
  if (!slug || typeof body.liked !== "boolean") {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const current = getLikeCount(slug)
  const count = setLikeCount(slug, body.liked ? current + 1 : current - 1)
  return NextResponse.json({ ok: true, count })
}
