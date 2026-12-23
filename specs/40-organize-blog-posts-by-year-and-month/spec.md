# Spec: Organize blog posts as Markdown files by year and month

> Issue: #40 — https://github.com/bedomax/bedomax.com/issues/40
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Turn the blog into a scalable file-based CMS: each post stays one Markdown file, files live under `content/blog/YYYY/MM/`, the loader discovers nested posts, public URLs stay `/blog/[slug]`, and the index lists stories newest first grouped by year and month.

## 2. Problem / Goal

Bedo wants the blog to work well and stay scalable as more stories are added. Posts are already one `.md` file each, but they sit in a flat `content/blog/` folder. `lib/blog.ts` only reads top-level files, so a year/month tree would not load. The index already sorts by frontmatter date and filters by month, yet the listing itself is a flat stream and the writing guides still describe the old layout.

A working blog should let Bedo add a post by dropping one Markdown file into the right year and month folder, then see it appear in the right place on `/blog`, in the sitemap, and in the RSS feed.

Lead-generation impact: clearer archives and stable post URLs make stories easier to find, share, and crawl, which supports the site’s “tell stories” goal and keeps a path from writing to contact.

## 3. Proposed Solution

1. Move every post to `content/blog/YYYY/MM/<slug>.md`, using the frontmatter `date` for the folder. Keep `README.md` at `content/blog/README.md`.
2. Rewrite `lib/blog.ts` to walk year and month folders, ignore non-post files, require the folder to match the post date, reject duplicate slugs, and keep the existing public API (`getAllPosts`, `getPostBySlug`, `getAllPostSlugs`).
3. Keep URLs at `/blog/[slug]`. The slug remains the filename without `.md`.
4. Sort published posts by date descending. On the index, group the visible list by year, then month. Group archive filters the same way.
5. Keep cookie-based English/Spanish, existing categories, search, featured treatment, sitemap, and RSS.
6. Update writing guides so a new post is created at `content/blog/YYYY/MM/my-new-post.md`.

Example:

```
content/blog/README.md
content/blog/2026/10/build-something-small.md
content/blog/2026/10/ai-becomes-part-of-the-work.md
content/blog/2026/09/shipping-before-you-feel-ready.md
content/blog/2026/09/making-space-to-notice.md
content/blog/2026/08/simple-is-a-decision.md
content/blog/2025/01/welcome.md
content/blog/2025/01/structuring-a-blog-with-nextjs.md
```

## 4. Architecture Decisions

### AD-1: Store posts in year and month folders

- **Context**: A flat folder works for a handful of posts and becomes hard to scan as the archive grows. Bedo asked for organization by file, month, and year.
- **Decision**: One Markdown file per post at `content/blog/YYYY/MM/<slug>.md`.
- **Alternatives considered**: Keep a flat folder and sort only in the UI. Prefix filenames with the date (`2026-10-12-slug.md`). Both keep URLs simple, but neither organizes the archive on disk by year and month.
- **Consequences / trade-offs**: Adding a post means choosing the year and month folder. The loader must walk nested directories.

### AD-2: Keep `/blog/[slug]` URLs

- **Context**: Current posts, sitemap, RSS, and internal links already use `/blog/[slug]`.
- **Decision**: The public URL stays the slug. Year and month organize files and the index, not the path.
- **Alternatives considered**: Dated URLs such as `/blog/2026/10/slug`. That would require redirects and break existing links.
- **Consequences / trade-offs**: Slugs must stay unique across the whole blog. The loader rejects duplicates.

### AD-3: Folder year and month must match the frontmatter date

- **Context**: The index, archives, sitemap, and feed all use the frontmatter date. A file in the wrong folder would make disk order and site order disagree.
- **Decision**: A post is loaded only when it lives in `YYYY/MM/` matching `date: YYYY-MM-DD`. Drafts follow the same rule.
- **Alternatives considered**: Trust the folder and ignore the date, or trust the date and ignore the folder. Either one lets the archive drift.
- **Consequences / trade-offs**: Moving a post to another month also means updating `date`, and the reverse.

### AD-4: Group the index by year and month

- **Context**: Month archive buttons already exist, but the main list is a single stream. Bedo asked for clear order by year and month.
- **Decision**: After newest-first sorting, render year headings and month headings, with posts under each month. Archive filters stay, grouped under years.
- **Alternatives considered**: Keep the flat list and rely only on archive buttons. That hides the year/month structure unless a filter is used.
- **Consequences / trade-offs**: The index gains headings. Search and category filters still apply, then remaining posts stay grouped.

### AD-5: Keep rendering static and bilingual via cookie locale

- **Context**: The site is SSG-first, English default, Spanish via `locale` cookie. No `/es` routes.
- **Decision**: Blog index and posts stay statically generated. Locale still comes from the cookie. Spanish titles and excerpts continue to come from frontmatter, with existing `messages` fallbacks.
- **Alternatives considered**: Locale-prefixed blog routes. Out of scope for this site.
- **Consequences / trade-offs**: Spanish metadata still depends on the request cookie, same as today.

## 5. Scope

**In scope:**

- Nested year/month Markdown posts
- Recursive loader with slug uniqueness and date/folder checks
- Index grouping by year and month
- Archive sidebar grouped by year
- Writing-guide updates
- Removal of the index “sample articles” label so the listing reads as the real blog
- Browser verification of `/blog` and a post page in English and Spanish

**Out of scope:**

- Changing home or contact backgrounds
- Adding `/es` routes
- Translating every sample post body into Spanish
- Rewriting sample post copy
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `content/blog/YYYY/MM/*.md` | Move each post into the folder that matches its date |
| 2 | `lib/blog.ts` | Walk year/month folders, validate path and slug, keep current exports |
| 3 | `components/blog-content.tsx` | Group listing and archives by year and month; drop the sample label |
| 4 | `lib/messages.ts` | Add year/month archive copy if needed; keep bilingual UI strings |
| 5 | `content/blog/README.md`, `content/BLOG_GUIDE.md`, `README.md`, `CLAUDE.md` | Document the year/month file layout |
| 6 | `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/sitemap.ts`, `app/feed.xml/route.ts` | Keep using the blog helpers; no URL change |

Data model changes / migrations: file moves only. Frontmatter stays the same.

## 7. SEO & Performance Impact

- Meta tags / structured data: unchanged. Blog and BlogPosting schema keep `/blog/[slug]` URLs.
- Core Web Vitals: still SSG. Nested `readdir` at build time is cheap for this archive size.
- URL / redirect changes: none. Existing `/blog/[slug]` links keep working.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`. Confirm `getAllPosts()` returns the five published posts in date order and `getPostBySlug` still resolves each slug.
- Manual verification: open `/blog` in English and Spanish; confirm year/month grouping, archive filters, search, and category filters. Open a post such as `/blog/build-something-small`. Confirm drafts stay unpublished. Check sitemap and `/feed.xml` still list the published slugs.
- Breakpoints: desktop and a narrow mobile width on `/blog`.
- Conversion tracking verification: not applicable.

## 9. Risks & Rollback

- Risks: a post left in the old flat folder would disappear from the site. A date/folder mismatch would hide a post. Duplicate slugs would make URLs ambiguous.
- Rollback strategy: restore the flat files and the previous `lib/blog.ts` loader. URLs do not change, so no redirect cleanup is needed.
