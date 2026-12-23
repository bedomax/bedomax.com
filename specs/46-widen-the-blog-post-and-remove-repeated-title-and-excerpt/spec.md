# Spec: Widen the blog post and remove repeated title and excerpt

> Issue: #46 — https://github.com/bedomax/bedomax.com/issues/46
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Make the blog post use more of the page width. Remove the excerpt from the post header and remove the repeated title at the start of the article body.

## 2. Problem / Goal

The post column is capped at `40rem`, so a wide screen leaves a large empty area. The header already shows the title and excerpt, then the body starts with the same title again.

Lead-generation impact: a wider, cleaner post is easier to read and keeps the story as the main content.

## 3. Proposed Solution

1. Widen the post title and body from `max-w-[40rem]` to `max-w-[52rem]`. Keep the right padding that clears the desktop nav.
2. Stop rendering the excerpt on `/blog/[slug]`. Keep excerpt in frontmatter for the index, metadata, and feed.
3. Remove the opening title paragraph from `content/blog/2026/12/i-like-to-write.md` in English and Spanish. The body starts with the first real paragraph.
4. Keep the byline.

## 4. Architecture Decisions

### AD-1: Widen, do not go full bleed

- **Context**: The user wants the post to occupy more space. A full-width line on a 1920px screen is too long to read.
- **Decision**: Raise the measure to `52rem`.
- **Alternatives considered**: Remove the max width; restore `820px`.
- **Consequences / trade-offs**: Lines are longer than now, still shorter than the full padded page.

### AD-2: Keep excerpt for listing and SEO

- **Context**: The index, metadata, and RSS still need the excerpt.
- **Decision**: Hide it only on the post page.
- **Alternatives considered**: Delete excerpt from frontmatter.
- **Consequences / trade-offs**: The listing card stays informative.

## 5. Scope

**In scope:**

- Post width
- Remove post-page excerpt
- Remove repeated title from the December post body
- English and Spanish checks

**Out of scope:**

- Index card copy
- Other pages
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/blog/[slug]/page.tsx` | Widen title and body; remove excerpt block |
| 2 | `content/blog/2026/12/i-like-to-write.md` | Remove the repeated opening title in EN and ES |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none; description still uses excerpt
- Core Web Vitals considerations: none
- URL / redirect changes: none

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog/i-like-to-write` ES/EN: title once, no excerpt under the header, body starts with the first paragraph
  - Desktop: article wider than before, no nav overlap
  - Phone: still readable
  - `/blog`: excerpt still appears on the listing card
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: wider lines; missing excerpt on the post page
- Rollback strategy: revert the page and Markdown edits
