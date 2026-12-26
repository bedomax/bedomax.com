import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import remarkGfm from "remark-gfm"
import remarkRehype from "remark-rehype"
import rehypeRaw from "rehype-raw"
import rehypeSanitize, { defaultSchema } from "rehype-sanitize"
import rehypeStringify from "rehype-stringify"

const postsDirectory = path.join(process.cwd(), "content/blog")
const localeMarker = "<!-- es -->"
const yearPattern = /^\d{4}$/
const monthPattern = /^(0[1-9]|1[0-2])$/
const slugPattern = /^[a-z0-9-]+$/

interface PostFile {
  slug: string
  relativePath: string
}

const articleSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), "figure", "figcaption"],
  attributes: {
    ...defaultSchema.attributes,
    img: ["src", "alt", "width", "height", "loading"],
    time: ["datetime"],
  },
}

export interface BlogListItem {
  slug: string
  title: string
  titleEs?: string
  titleLines?: string[]
  titleLinesEs?: string[]
  excerpt: string
  excerptEs?: string
  excerptLines?: string[]
  excerptLinesEs?: string[]
  date: string
  author?: string
  category: string
  categoryLabel: string
  minutes: number
  featured?: boolean
}

export interface BlogPost extends BlogListItem {
  content: string
  contentEs?: string
  tags?: string[]
  image?: string
  note?: string
  noteEs?: string
  updated?: string
  gptzero?: string
  gptzeroImage?: string
}

function asDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const month = String(value.getMonth() + 1).padStart(2, "0")
    const day = String(value.getDate()).padStart(2, "0")
    return `${value.getFullYear()}-${month}-${day}`
  }
  const text = String(value || "")
  return /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : ""
}

function asLines(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined
  const lines = value.map((line) => String(line)).filter(Boolean)
  return lines.length > 0 ? lines : undefined
}

function categoryId(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function readingMinutes(markdown: string, given?: unknown) {
  const minutes = Number(given)
  if (Number.isFinite(minutes) && minutes > 0) return Math.round(minutes)
  const words = markdown.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

function splitBodies(markdown: string) {
  const index = markdown.indexOf(localeMarker)
  if (index === -1) return { en: markdown.trim(), es: undefined }
  return {
    en: markdown.slice(0, index).trim(),
    es: markdown.slice(index + localeMarker.length).trim() || undefined,
  }
}

function demotePageHeading() {
  return (tree: { type?: string; tagName?: string; children?: unknown[] }) => {
    const walk = (node: { type?: string; tagName?: string; children?: unknown[] }) => {
      if (node.type === "element" && node.tagName === "h1") node.tagName = "h2"
      node.children?.forEach((child) => walk(child as typeof node))
    }
    walk(tree)
  }
}

async function renderMarkdown(markdown: string) {
  const file = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(demotePageHeading)
    .use(rehypeSanitize, articleSchema)
    .use(rehypeStringify)
    .process(markdown)

  return String(file)
}

function folderMatchesDate(relativePath: string, date: string) {
  const [year, month] = relativePath.split(path.sep)
  return Boolean(year && month && date.startsWith(`${year}-${month}`))
}

function listFiles(): PostFile[] {
  if (!fs.existsSync(postsDirectory)) return []

  const files: PostFile[] = []
  const years = fs.readdirSync(postsDirectory, { withFileTypes: true })

  for (const yearEntry of years) {
    if (!yearEntry.isDirectory() || !yearPattern.test(yearEntry.name)) continue
    const yearPath = path.join(postsDirectory, yearEntry.name)
    const months = fs.readdirSync(yearPath, { withFileTypes: true })

    for (const monthEntry of months) {
      if (!monthEntry.isDirectory() || !monthPattern.test(monthEntry.name)) continue
      const monthPath = path.join(yearPath, monthEntry.name)
      const monthFiles = fs.readdirSync(monthPath, { withFileTypes: true })

      for (const fileEntry of monthFiles) {
        if (!fileEntry.isFile() || !fileEntry.name.endsWith(".md")) continue
        const slug = fileEntry.name.replace(/\.md$/, "")
        if (!slugPattern.test(slug)) continue
        files.push({
          slug,
          relativePath: path.join(yearEntry.name, monthEntry.name, fileEntry.name),
        })
      }
    }
  }

  const seen = new Map<string, string>()
  for (const file of files) {
    const previous = seen.get(file.slug)
    if (previous) {
      throw new Error(`Duplicate blog slug "${file.slug}" in ${previous} and ${file.relativePath}`)
    }
    seen.set(file.slug, file.relativePath)
  }

  return files
}

function findFileBySlug(slug: string) {
  return listFiles().find((file) => file.slug === slug) || null
}

function readFrontmatter(file: PostFile) {
  const raw = fs.readFileSync(path.join(postsDirectory, file.relativePath), "utf8")
  const { data, content } = matter(raw)
  const bodies = splitBodies(content)
  const categoryLabel = String(data.category || data.tags?.[0] || "Notes")
  const date = asDate(data.date)

  return {
    slug: file.slug,
    data,
    bodies,
    date,
    categoryLabel,
    category: categoryId(categoryLabel) || "notes",
    published: data.published !== false && Boolean(date) && folderMatchesDate(file.relativePath, date),
  }
}

function toListItem(file: PostFile): BlogListItem | null {
  const post = readFrontmatter(file)
  if (!post.published) return null

  return {
    slug: post.slug,
    title: String(post.data.title || "Untitled"),
    titleEs: post.data.titleEs ? String(post.data.titleEs) : undefined,
    titleLines: asLines(post.data.titleLines),
    titleLinesEs: asLines(post.data.titleLinesEs),
    excerpt: String(post.data.excerpt || ""),
    excerptEs: post.data.excerptEs ? String(post.data.excerptEs) : undefined,
    excerptLines: asLines(post.data.excerptLines),
    excerptLinesEs: asLines(post.data.excerptLinesEs),
    date: post.date,
    author: post.data.author ? String(post.data.author) : undefined,
    category: post.category,
    categoryLabel: post.categoryLabel,
    minutes: readingMinutes(post.bodies.en, post.data.minutes),
    featured: post.data.featured === true,
  }
}

export async function getAllPosts(): Promise<BlogListItem[]> {
  return listFiles()
    .map(toListItem)
    .filter((post): post is BlogListItem => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!slugPattern.test(slug)) return null
  const file = findFileBySlug(slug)
  if (!file) return null

  const post = readFrontmatter(file)
  if (!post.published) return null

  const item = toListItem(file)
  if (!item) return null

  return {
    ...item,
    content: await renderMarkdown(post.bodies.en),
    contentEs: post.bodies.es ? await renderMarkdown(post.bodies.es) : undefined,
    tags: Array.isArray(post.data.tags) ? post.data.tags.map(String) : undefined,
    image: post.data.image ? String(post.data.image) : undefined,
    note: post.data.note ? String(post.data.note) : undefined,
    noteEs: post.data.noteEs ? String(post.data.noteEs) : undefined,
    updated: asDate(post.data.updated) || undefined,
    gptzero: post.data.gptzero ? String(post.data.gptzero) : undefined,
    gptzeroImage: post.data.gptzeroImage ? String(post.data.gptzeroImage) : undefined,
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await getAllPosts()
  return posts.map((post) => post.slug)
}
