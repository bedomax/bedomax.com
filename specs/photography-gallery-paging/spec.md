# Spec: Photography gallery paging, lightbox, and photo URLs

> Type: feature
> Date: 2026-12-23

## 1. Overview

The photography page currently mounts every photograph on first load, including a second copy for the desktop layout. This change loads the gallery in pages as the visitor scrolls, opens a large view on click, and gives each photograph a stable URL.

## 2. Problem / Goal

The gallery is slow because about 34 images, roughly 16 MB of source files, are requested up front and rendered twice. Visitors also cannot open a photograph large or share a direct link to one image.

## 3. Proposed Solution

- Keep the first page of photographs in the initial HTML.
- Append later pages from `GET /api/photography` when a sentinel near the bottom of the gallery enters the viewport.
- Render each photograph once.
- Clicking a photograph opens a large view and changes the URL to `/photography/[id]`.
- A direct visit to `/photography/[id]` shows that photograph on its own page, with previous/next links.
- Add the photograph URLs to the sitemap.

## 4. Architecture Decisions

### AD-1: Page the gallery through a local API

- **Context**: The photo catalog is a static list in the repo. The page is slow because every image mounts at once.
- **Decision**: Serve slices from `/api/photography?filter=&offset=&limit=`. The first slice is rendered on the server; later slices are fetched on scroll.
- **Alternatives considered**: Client-only lazy images still mount every node and still request too much work up front. A "load more" button is simpler but the request asked for scroll loading.
- **Consequences**: Filter changes reset the loaded window. The closing line stays below the gallery and appears after the current filter is fully loaded.

### AD-2: Photograph URLs with an intercepted large view

- **Context**: A large view needs a shareable URL, and browsing should stay on the gallery when opened from it.
- **Decision**: Add `/photography/[id]`. From the gallery, an intercepting route shows the large view over the gallery. A direct visit or refresh shows the standalone photograph page.
- **Alternatives considered**: A query string such as `?photo=` is weaker to share and index. A full navigation on every click loses gallery scroll position.
- **Consequences**: Previous/next in the large view updates the same photograph URL.

## 5. Scope

**In scope:**

- Infinite scroll paging for All, Mountains, and Cities
- Click-to-enlarge with keyboard close and previous/next
- `/photography/[id]` URLs, metadata, and sitemap entries
- English and Spanish UI copy

**Out of scope:**

- Changing photograph selection, captions, or filters
- New locale routes
- Committing or deploying

## 6. Implementation Plan

- `lib/photography.ts`: catalog and page helper
- `app/api/photography/route.ts`: paged JSON
- `components/photography-content.tsx`: first page, scroll loading, links
- `components/photo-lightbox.tsx`: large view
- `app/photography/[slug]/page.tsx`: standalone photograph page
- `app/photography/layout.tsx` and `app/photography/@modal/...`: intercepted large view
- `lib/messages.ts`, `app/sitemap.ts`

## 7. SEO & Performance Impact

- First photographs remain in the initial HTML.
- Each photograph gets a canonical URL, title, description, and Open Graph image.
- Sitemap lists `/photography/[id]`.

## 8. Test Plan

- `/photography` shows only the first page, then more photographs after scrolling.
- Mountains and Cities reset and page their own sets.
- Click opens the large view and the address bar shows `/photography/[id]`.
- Direct load of that URL shows the photograph, and Escape/back returns to the gallery when opened from it.
- English and Spanish copy.
- Desktop and mobile.
- `npx tsc --noEmit`

## 9. Risks & Rollback

- Intercepted routes can fail to close cleanly; the standalone page remains the fallback.
- Revert by restoring the previous gallery component and removing the new routes.
