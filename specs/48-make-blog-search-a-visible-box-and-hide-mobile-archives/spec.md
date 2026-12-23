# Spec: Make blog search a visible box and hide mobile archives

> Issue: #48 — https://github.com/bedomax/bedomax.com/issues/48
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Give the blog search a visible box with a light opacity background so it stays easy to find. Keep Categories and Archives on desktop only.

## 2. Problem / Goal

The search field is transparent and blends into the blue page. On smaller screens the archive list still sits under the posts and looks unfinished. Categories are already hidden below `lg`, but Archives remain.

## 3. Proposed Solution

1. Wrap the search field in a box with a translucent white background, a light border, and padding. Keep the search icon and bilingual placeholder.
2. Keep search visible on phone, tablet, and desktop.
3. Hide Archives below `lg`, matching Categories. Desktop keeps both in the sidebar.

## 4. Architecture Decisions

### AD-1: Search stays on every width

- **Context**: Search is useful on a phone. The problem is visibility, not presence.
- **Decision**: Keep the search field on responsive layouts and make the box visible.
- **Alternatives considered**: Hide search on mobile; move search into the menu.
- **Consequences / trade-offs**: The mobile page still has one filter control under the posts.

### AD-2: Archives follow the same desktop-only rule as Categories

- **Context**: The user said Categories and Archives look bad on responsive and should be desktop only.
- **Decision**: Add `hidden lg:block` to the Archives nav.
- **Alternatives considered**: Move archives into the mobile menu.
- **Consequences / trade-offs**: Month filtering on a phone requires a desktop width or a shared URL.

## 5. Scope

**In scope:**

- Search box styling
- Hide Archives below `lg`
- English and Spanish
- Phone and desktop checks

**Out of scope:**

- Moving archives into the menu
- Changing category menu links
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/blog-content.tsx` | Style search as an opacity box; hide Archives below `lg` |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none
- Core Web Vitals considerations: none
- URL / redirect changes: archive URLs still work if opened directly

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog` at 375 ES/EN: search box visible; Categories and Archives gone
  - Search still filters posts
  - `/blog` at desktop: search box, Categories, and Archives visible
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: archive filters unavailable on a phone
- Rollback strategy: revert the blog index class changes
