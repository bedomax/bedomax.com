# Spec: Update photography captions and remove snow meadow photo

> Issue: #16 — https://github.com/bedomax/bedomax.com/issues/16
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Update four photography captions from Bedo's notes, add a date to the Venice canal photo, and remove the snow-and-meadow photo from the gallery.

## 2. Problem / Goal

Several gallery captions are still generic. Bedo supplied the real stories and asked to delete `Nieve y pajonal`. The site must show the new stories in Spanish and English, keep existing dates, add the Venice date, and stop publishing the deleted photo.

## 3. Proposed Solution

Update localized titles in `lib/messages.ts` and English fallback titles/alts in `lib/photography.ts`. Keep photo ids and existing dates. Add `date: "2010-01-22"` to `venice-canal` because `01/22/2010` can only be January 22, 2010.

Remove the `snow-meadow` catalog entry, both locale titles, and the original plus gallery JPEG files. `/photography/snow-meadow` should 404 after the catalog no longer includes that id.

Spanish titles keep Bedo's wording, with light spelling fixes (`llevé`, `Berlín`, `reencuentro`, `tenía`, `épocas`, `había`, `llegué`, and `del` before Cotopaxi).

## 4. Architecture Decisions

### AD-1: Remove the photo from the catalog and delete its files

- **Context**: Bedo asked to delete the snow-and-meadow photo.
- **Decision**: Remove it from `photos`, messages, sitemap-derived routes, and `public/images`.
- **Alternatives considered**: Hide it with a flag. That would leave a dead URL and unused files.
- **Consequences / trade-offs**: `/photography/snow-meadow` returns 404. Adjacent photo navigation skips it.

### AD-2: Store the Venice date as ISO

- **Context**: Bedo wrote `01/22/2010`. Day 22 cannot be a month.
- **Decision**: Store `2010-01-22`. Spanish shows `22/01/2010`; English shows `01/22/2010`.
- **Alternatives considered**: Leave Venice undated.
- **Consequences / trade-offs**: The caption gains a date prefix like the other dated photos.

## 5. Scope

**In scope:**

- Captions for `volcano-slope`, `stone-peak`, `venice-canal`, and `detroit-skyline`
- Venice date
- Removal of `snow-meadow` and its image files

**Out of scope:**

- Other photo captions
- Gallery layout, filters, or paging behavior beyond the shorter catalog
- Changing remaining photo slugs

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace EN/ES titles; remove `snow-meadow` |
| 2 | `lib/photography.ts` | Replace titles/alts; add Venice date; remove `snow-meadow` |
| 3 | `public/images/photo-snow-meadow.jpg`, `public/images/gallery/photo-snow-meadow.jpg` | Delete files |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: updated photo pages pick up new titles and alts. Sitemap drops `/photography/snow-meadow`.
- Core Web Vitals considerations: none.
- URL / redirect changes: deleted photo URL is no longer generated. No redirect unless requested.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES; open each updated photo; confirm snow-meadow is gone; `/photography/snow-meadow` is 404.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: a saved link to `/photography/snow-meadow` will 404.
- Rollback strategy: restore the catalog entries, titles, and image files.
