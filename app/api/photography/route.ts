import { NextRequest, NextResponse } from "next/server"
import { getPhotoPage, isPhotoFilter, PHOTO_PAGE_SIZE } from "@/lib/photography"

export function GET(request: NextRequest) {
  const filterParam = request.nextUrl.searchParams.get("filter")
  const filter = isPhotoFilter(filterParam) ? filterParam : "all"
  const offset = Number(request.nextUrl.searchParams.get("offset") ?? "0")
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? String(PHOTO_PAGE_SIZE))

  if (!Number.isFinite(offset) || offset < 0 || !Number.isFinite(limit) || limit < 1) {
    return NextResponse.json({ error: "Invalid pagination" }, { status: 400 })
  }

  return NextResponse.json(getPhotoPage(filter, Math.floor(offset), Math.floor(limit)))
}
