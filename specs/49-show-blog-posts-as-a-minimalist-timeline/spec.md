# Spec: Show blog posts as a minimalist timeline

> Issue: #49 — https://github.com/bedomax/bedomax.com/issues/49
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Turn the blog index into a minimalist timeline. Year, month, and each post sit on a thin vertical line so the notes read as a sequence over time.

## 2. Problem / Goal

The index already groups posts by year and month, but the headings stack without a visual thread. A quiet timeline makes the archive easier to scan and keeps the page minimal.

## 3. Proposed Solution

On `/blog`, wrap the grouped list in a left rail:

1. A 1px vertical line in translucent white.
2. The year stays as the existing small heading with the yellow rule, aligned to the line.
3. The month stays as a serif heading under the year.
4. Each post gets a small yellow square on the line, then the current date, title, excerpt, and read link.
5. Keep search, desktop categories and archives, pagination, and post URLs at `/blog/[slug]`.

The timeline uses the posts already on the current page, newest first.

## 4. Architecture Decisions

### AD-1: Timeline on the existing year/month groups

- **Context**: The loader and index already group by year and month.
- **Decision**: Add the line and markers in `components/blog-content.tsx`. No new data model.
- **Alternatives considered**: A separate timeline component; dated URLs.
- **Consequences / trade-offs**: Pagination still shows only the current page of the timeline.

### AD-2: Brand markers, not a new visual system

- **Context**: The site uses white type, blue ground, and yellow rules.
- **Decision**: Use a hairline, yellow squares, and the current type scale.
- **Alternatives considered**: Circles, cards, or icons.
- **Consequences / trade-offs**: The timeline stays quiet even with one published post.

## 5. Scope

**In scope:**

- Blog index timeline layout
- Phone and desktop
- English and Spanish

**Out of scope:**

- Publishing draft posts
- Changing post URLs
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/blog-content.tsx` | Draw the timeline rail, year/month markers, and post dots |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none
- Core Web Vitals considerations: none
- URL / redirect changes: none. Posts stay `/blog/[slug]`.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog` at 375 and desktop, ES and EN: timeline line visible, year/month/post aligned
  - Post link still opens `/blog/i-like-to-write`
  - Search still filters
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: the rail crowds the title on a narrow phone
- Rollback strategy: revert the blog index markup
