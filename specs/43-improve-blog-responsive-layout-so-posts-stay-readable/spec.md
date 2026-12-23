# Spec: Improve blog responsive layout so posts stay readable

> Issue: #43 — https://github.com/bedomax/bedomax.com/issues/43
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Fix the blog index and post pages so stories stay readable on phone, tablet, and desktop. On stacked layouts the posts come first and the search/filter sidebar follows. On desktop the article text stays clear of the right-side site navigation.

## 2. Problem / Goal

The blog index uses `max-lg:order-first` on the aside, so search, categories, and archives appear above the posts on phone and tablet. The only public story sits below that sidebar, which makes the page feel disordered and hides the article.

The two-column index also starts at `lg` (1024px), the same breakpoint where the site navigation becomes a right-side stack. At 1024px the post column is squeezed between the filter sidebar and the site nav.

On `/blog/i-like-to-write`, the article uses `max-w-[820px]` with only `lg:px-12`. At 1024px the title overlaps the site navigation (`CONTACTO` / language switch).

Lead-generation impact: a readable blog keeps the writing path usable, which supports the site’s story goal and the path from a post to contact.

## 3. Proposed Solution

1. On the blog index, keep DOM order as posts then aside. Remove `max-lg:order-first` so stacked layouts show the stories first, then search, categories, and archives.
2. Start the two-column index at `xl` (1280px), where there is room for the post list, the filter sidebar, and the site navigation. Keep `lg:pr-[200px]` so content stays clear of the site nav from 1024px up.
3. On the post page, add `lg:pr-[200px]` so the title and body stay left of the site navigation. Keep the current modest top spacing (`lg:pt-[136px]`, `lg:mt-8`).

## 4. Architecture Decisions

### AD-1: Posts before filters on stacked layouts

- **Context**: Readers open `/blog` to read stories. The sidebar is secondary.
- **Decision**: Show posts first below `xl`. Leave search, categories, and archives after the list.
- **Alternatives considered**: Keep filters first; collapse filters behind a button.
- **Consequences / trade-offs**: Filters take an extra scroll on small screens. The article is visible immediately. No extra UI.

### AD-2: Two-column index from `xl`

- **Context**: At `lg` the site nav already occupies the right edge.
- **Decision**: Use `xl:flex-row` and `xl:w-56` for the aside.
- **Alternatives considered**: Keep two columns at `lg` and shrink type; hide the site nav earlier.
- **Consequences / trade-offs**: Tablet and small desktop stay single column. Wide desktop keeps the current sidebar.

### AD-3: Reserve right space on the post page

- **Context**: Other overlay pages already reserve right padding for the site nav (`lg:pr-[150px]` or `lg:pr-[200px]`).
- **Decision**: Add `lg:pr-[200px]` to the post article, matching the blog index.
- **Alternatives considered**: Push the whole post below the 282px header; shrink the title only.
- **Consequences / trade-offs**: The title wraps earlier at 1024px and no longer collides with the nav. Top spacing stays modest.

## 5. Scope

**In scope:**

- Blog index stacked order and two-column breakpoint
- Blog post right padding at `lg`
- Browser checks in English and Spanish at 375, 768, 1024, 1280, and 1920

**Out of scope:**

- Home and contact backgrounds
- New routes or locale URL prefixes
- Changing post copy
- Committing, pushing, or deploying

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/blog-content.tsx` | Posts first on stacked layouts; two-column layout from `xl` |
| 2 | `app/blog/[slug]/page.tsx` | Add `lg:pr-[200px]` so the article clears the site nav |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none
- Core Web Vitals considerations: layout-only CSS; no new client JS
- URL / redirect changes: none

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog` at 375 and 768: post visible before search/categories/archives
  - `/blog` at 1024: single column, post readable, site nav clear of the title
  - `/blog` at 1280 and 1920: two columns, filters on the right, site nav clear
  - `/blog/i-like-to-write` at 375, 768, 1024, 1280, 1920 in ES and EN: title and body readable, no overlap with nav
  - Back link still opens `/blog`
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: filters are lower on the page on mobile; post title wraps more at 1024px
- Rollback strategy: revert the two className changes
