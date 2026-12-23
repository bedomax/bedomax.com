# Spec: Compress gallery images and show loading states

> Issue: #10 — https://github.com/bedomax/bedomax.com/issues/10
> Type: feature
> Branch: `feat/10-compress-gallery-images-and-show-loading`
> Author: agent · Date: 2026-12-23

## 1. Overview

The photography gallery currently serves original JPEG files, so the grid is slow to appear. This work serves compressed gallery images in the grid, shows a loading state while each image loads, and loads the original file only when a visitor opens a photo larger, with a loading state there as well.

## 2. Problem / Goal

The gallery uses `unoptimized` Next Image tags pointing at `/images/photo-*.jpg`. Those originals are typically 250KB–1.3MB each. The first page of six photos can transfer several megabytes before the grid looks complete. Next Image optimization was previously disabled because some optimizer requests hung.

Visitors should see the gallery quickly. The original photograph should appear only in the large view (modal or `/photography/[id]`), and both the grid and the large view should show a loading indicator until the image is ready.

This is a personal photography page, not a lead-gen form. Faster image loading still supports the site goal of a fast, content-first experience.

## 3. Proposed Solution

1. Generate a compressed gallery derivative for every catalog photo:
   - Longest side at most 1400px
   - JPEG quality around 72, progressive, metadata stripped
   - Stored at `/images/gallery/photo-<id>.jpg`
   - Keep the original `/images/photo-<id>.jpg` unchanged
2. Add `gallerySrc` (or derive it from `src`) on each photo so the gallery and API return the compressed path.
3. In the gallery grid, render the compressed image. While it loads, show a reserved aspect-ratio placeholder and a loading indicator. Fade the image in when it is ready.
4. In the lightbox / photo page, load the original image. Show the compressed image underneath if available, plus a loading indicator, until the original is ready.
5. Keep photo URLs, filters, paging, captions, and bilingual copy. Add EN/ES strings for the image loading label.

## 4. Architecture Decisions

### AD-1: Pre-generated gallery JPEGs instead of the Next image optimizer

- **Context**: Gallery images were switched to `unoptimized` after optimizer requests hung, including large `w=3840` requests.
- **Decision**: Ship static compressed gallery JPEGs and keep serving originals as static files.
- **Alternatives considered**: Re-enable `next/image` optimization with tighter `sizes`; on-the-fly API resizing.
- **Consequences / trade-offs**: Extra files in the repo, but predictable load times and no optimizer hangs.

### AD-2: Originals only in the large view

- **Context**: The owner asked that the original appear only when a photo is opened larger.
- **Decision**: Grid uses `/images/gallery/...`; modal and `/photography/[id]` use the original `src`. Open Graph metadata continues to use the original.
- **Alternatives considered**: Always load originals in the background after the grid appears.
- **Consequences / trade-offs**: Opening a photo may wait briefly for the original; the loading state covers that wait.

### AD-3: Loading UI on both surfaces

- **Context**: Compressed files can still take a moment on slow connections, and originals are larger.
- **Decision**: Each gallery figure and the large view show a loading indicator until the displayed image fires `onLoad`. The large view may show the compressed image first so the frame is not empty.
- **Alternatives considered**: Native lazy-load only, with no visible indicator.
- **Consequences / trade-offs**: Slightly more UI, clearer wait state.

## 5. Scope

**In scope:**

- Compressed gallery derivatives for all catalog photos
- Gallery grid loading states
- Large-view original loading with a loading state
- EN/ES loading copy
- Keep existing gallery paging, filters, modal, and photo URLs

**Out of scope:**

- Recompressing or replacing the original photographs
- Volunteer collage, selfies, or project images unless they block this work
- Changing captions, dates, or catalog order
- Commit, push, or deploy unless later requested

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/images/gallery/*.jpg` | Generate compressed gallery derivatives from the originals |
| 2 | `lib/photography.ts` | Expose gallery image path for each photo |
| 3 | `components/photography-content.tsx` | Render compressed images with a loading state |
| 4 | `components/photo-lightbox.tsx` | Load the original in the large view with a loading state |
| 5 | `lib/messages.ts` | Add EN/ES image-loading strings |
| 6 | `app/api/photography/route.ts` | No contract change beyond photos already including the gallery path |

Data model changes / migrations: none. Photo records gain a gallery path derived from the existing `src`.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: Open Graph images stay on the original files.
- Core Web Vitals considerations: smaller gallery payloads should improve LCP on `/photography`. Aspect-ratio placeholders avoid layout shift. Gallery images stay lazy except the first visible items.
- URL / redirect changes: none. `/photography` and `/photography/[id]` stay the same.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/photography` first page uses `/images/gallery/` files and shows loading until each image appears
  - Scroll loads more compressed images
  - Click opens the large view, shows loading, then the original `/images/photo-*.jpg`
  - Direct `/photography/snow-light` loads the original with a loading state
  - Filters, paging, close, Escape, and prev/next still work
  - Desktop and ~390px mobile
  - EN and ES loading copy
- Conversion tracking verification: not applicable

## 9. Risks & Rollback

- Risks: a missing gallery file would blank a grid image; originals could still feel slow on a poor connection.
- Rollback strategy: revert the gallery components to the original `src` and remove `/images/gallery/`.
