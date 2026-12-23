# Spec: Keep only the real December blog post and add pagination

> Issue: #42 — https://github.com/bedomax/bedomax.com/issues/42
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

The public blog should show only the real December post, `i-like-to-write`. Sample posts stay in the repo as unpublished drafts. Search remains available, and pagination is added so the index can grow without a redesign.

## 2. Problem / Goal

The blog index still lists sample posts next to the first real story. Bedo wants the live blog to show only that December post. Search already filters titles and excerpts on the client. Pagination does not exist, so a longer archive would dump every post onto one page.

Lead-generation impact: a real first post and a listing that can scale keep the writing path credible, which supports the site’s story goal and the path from a post to contact.

## 3. Proposed Solution

Set `published: false` on the five sample posts. Keep the two January 2025 drafts unpublished. Leave the Markdown files in `content/blog/YYYY/MM/` so they can be restored later.

Keep the existing client search. Store search, category, archive month, and page in the URL (`q`, `category`, `month`, `page`) so the listing is shareable. Show 5 posts per page. Hide the pager when there is only one page. Reset to page 1 when search, category, or archive changes. Add bilingual Previous / Next / Page labels.

Paginated URLs use a self-canonical such as `/blog?page=2`. Search URLs stay `noindex, follow` and canonicalize to `/blog`.

## 4. Architecture Decisions

### AD-1: Unpublish samples instead of deleting them

- **Context**: Sample posts document the blog format and may be useful later.
- **Decision**: Keep the files and set `published: false`.
- **Alternatives considered**: Delete the samples; leave them published.
- **Consequences / trade-offs**: The public index is clean, and the drafts remain available in the repo.

### AD-2: URL state for search and pagination

- **Context**: Filters and pagination should be shareable and crawlable.
- **Decision**: Read `q`, `category`, `month`, and `page` from search params. Update them with `router.replace`.
- **Alternatives considered**: Local React state only.
- **Consequences / trade-offs**: Reloading or sharing a filtered page keeps the same view. The index becomes request-aware because it reads search params.

### AD-3: Hide the pager on a single page

- **Context**: With one real post, a pager would be empty chrome.
- **Decision**: Render Previous / Next only when more than one page exists.
- **Alternatives considered**: Always show a disabled pager.
- **Consequences / trade-offs**: The current blog stays quiet. The controls appear automatically once a sixth published post exists.

## 5. Scope

**In scope:**

- Unpublish sample posts
- Keep search working in English and Spanish
- Add pagination with unique page URLs
- Hide pagination while only one page exists

**Out of scope:**

- Deleting sample Markdown files
- Changing post URLs
- RSS or sitemap structure beyond unpublished posts dropping out automatically
- Committing, pushing, or deploying

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `content/blog/2026/08/*.md`, `content/blog/2026/09/*.md`, `content/blog/2026/10/*.md` | Set sample posts to `published: false` |
| 2 | `components/blog-content.tsx` | Keep search, add URL-backed pagination, 5 posts per page |
| 3 | `lib/messages.ts` | Add Previous / Page / pagination labels in EN and ES |
| 4 | `app/blog/page.tsx` | Self-canonical paginated URLs; noindex search URLs |

Data model changes / migrations: none. Frontmatter `published` already controls visibility.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: paginated `/blog?page=N` is self-canonical. Search URLs are `noindex, follow`.
- Core Web Vitals considerations: the index still SSRs the published post list; pagination only slices the rendered page.
- URL / redirect changes: post URLs stay `/blog/[slug]`. Listing state uses query params.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog` shows only “I like writing…” / “Me gusta escribir…”
  - Sample post URLs return 404
  - Search finds the December post and shows the empty state for a miss
  - Temporarily republish samples, confirm page 2, then restore unpublished samples
  - English and Spanish, desktop and mobile
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: a sample post left `published: true`; pagination controls showing with one post; client import of the filesystem blog loader.
- Rollback strategy: set sample posts back to `published: true` and revert the index pagination changes.
