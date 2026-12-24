import fs from "fs"
import path from "path"

const likesPath = path.join(process.cwd(), "data/blog-likes.json")
const memoryCounts = new Map<string, number>()

function readFileCounts(): Record<string, number> {
  try {
    const raw = fs.readFileSync(likesPath, "utf8")
    const parsed = JSON.parse(raw) as Record<string, unknown>
    return Object.fromEntries(
      Object.entries(parsed).map(([slug, count]) => [slug, Math.max(0, Number(count) || 0)]),
    )
  } catch {
    return {}
  }
}

function writeFileCounts(counts: Record<string, number>) {
  fs.mkdirSync(path.dirname(likesPath), { recursive: true })
  fs.writeFileSync(likesPath, `${JSON.stringify(counts, null, 2)}\n`)
}

export function getLikeCount(slug: string) {
  if (memoryCounts.has(slug)) return memoryCounts.get(slug) || 0
  const count = readFileCounts()[slug] || 0
  memoryCounts.set(slug, count)
  return count
}

export function setLikeCount(slug: string, count: number) {
  const next = Math.max(0, count)
  memoryCounts.set(slug, next)
  try {
    const counts = readFileCounts()
    counts[slug] = next
    writeFileCounts(counts)
  } catch {
    // Keep the in-memory count when the host cannot write the file.
  }
  return next
}
