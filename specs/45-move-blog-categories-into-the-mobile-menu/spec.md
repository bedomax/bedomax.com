# Spec: Move blog categories into the mobile menu

> Issue: #45 — https://github.com/bedomax/bedomax.com/issues/45
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

On responsive layouts, remove the Categories block from the blog index and list those categories in the mobile menu as subcategories of Blog. Desktop keeps the category sidebar.

## 2. Problem / Goal

On smaller screens the blog index stacks search, categories, and archives under the posts. Categories repeat a filter that can live in navigation, and they make the page longer after the story.

Lead-generation impact: a shorter mobile blog is easier to read, and category links stay one tap away in the menu.

## 3. Proposed Solution

1. Hide the Categories nav on the blog index below `lg`. Keep search and archives on the page. Keep the desktop category sidebar from `lg` up.
2. In the mobile menu, under BLOG, add subcategory links for Building, Technology, and Life. Each link opens `/blog?category=<id>`.
3. Use the existing bilingual category labels from `messages.blog.filters`.
4. Mark Blog and the current subcategory as current when the URL matches.

## 4. Architecture Decisions

### AD-1: Hide categories only below `lg`

- **Context**: The hamburger menu appears below `lg`. From `lg` up the desktop nav is visible.
- **Decision**: Hide page categories below `lg`. Keep them in the desktop sidebar.
- **Alternatives considered**: Hide categories at every stacked width, including 1024–1279.
- **Consequences / trade-offs**: Tablet widths that already show the desktop nav still see the category sidebar.

### AD-2: Static category list in the menu

- **Context**: `Header` is a client component and cannot read Markdown posts from disk.
- **Decision**: Use the known filter ids `building`, `technology`, and `life`.
- **Alternatives considered**: Fetch categories from an API; pass posts into every page header.
- **Consequences / trade-offs**: A category with no published posts still appears and opens the empty state.

### AD-3: Read the current category on the client

- **Context**: `useSearchParams` can force a Suspense boundary on static pages.
- **Decision**: Read `category` from `window.location.search` after mount and when the path changes.
- **Alternatives considered**: `useSearchParams`; no active state for subcategories.
- **Consequences / trade-offs**: The active underline appears after hydration.

## 5. Scope

**In scope:**

- Mobile menu Blog subcategories
- Hide index Categories below `lg`
- English and Spanish
- Phone and desktop checks

**Out of scope:**

- Moving search or archives into the menu
- Desktop nav subcategories
- New category taxonomy
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/header.tsx` | Add Blog subcategory links in the mobile menu |
| 2 | `components/blog-content.tsx` | Hide the Categories nav below `lg` |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none
- Core Web Vitals considerations: no new fonts or network calls
- URL / redirect changes: category URLs stay `/blog?category=<id>`

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog` at 375 ES/EN: Categories block gone; search and archives remain
  - Mobile menu: BLOG, then Building / Technology / Life (or Spanish labels)
  - Tap Life: `/blog?category=life` shows the December post
  - `/blog` at desktop: Categories sidebar still visible
  - Other pages: mobile menu still opens and Blog subcategories work
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: empty categories appear in the menu; stacked tablet still shows categories
- Rollback strategy: revert the header and blog index changes
