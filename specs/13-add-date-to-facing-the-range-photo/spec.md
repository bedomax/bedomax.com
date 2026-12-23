# Spec: Add date to facing-the-range photo

> Issue: #13 — https://github.com/bedomax/bedomax.com/issues/13
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Add the date `02/01/2025` to the `seated-ridge` photography caption. The existing titles stay the same.

## 2. Problem / Goal

Bedo selected the `Facing the range` caption on `/photography` and supplied `02/01/2025`. That photo currently has no date. Captions that have a date render as `date — title`, with Spanish `DD/MM/YYYY` and English `MM/DD/YYYY`.

## 3. Proposed Solution

Add `date: "2025-01-02"` to the `seated-ridge` entry in `lib/photography.ts`. Interpret `02/01/2025` as 2 January 2025, matching Chilean day/month order.

Keep id, slug, titles, alt, and image files unchanged. Gallery, lightbox, and sitemap already read `photo.date`.

## 4. Architecture Decisions

### AD-1: Store the date as ISO and keep locale formatting

- **Context**: Other dated photos store `YYYY-MM-DD` and format at render time.
- **Decision**: Store `2025-01-02`. Do not hardcode `02/01/2025` into the title strings.
- **Alternatives considered**: Treat the input as US `MM/DD/YYYY` (1 February 2025). Bedo writes dates in Chilean order.
- **Consequences / trade-offs**: Spanish shows `02/01/2025`. English shows `01/02/2025`.

## 5. Scope

**In scope:**

- Date on `seated-ridge`
- Gallery caption, lightbox caption, and sitemap lastModified

**Out of scope:**

- Changing the caption text
- Other photos
- Image files or layout

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/photography.ts` | Add `date: "2025-01-02"` to `seated-ridge` |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none required. Photo page metadata uses title and alt, not the visible date.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES; open the photo modal; open `/photography/seated-ridge`. Confirm the date appears before the existing title.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: wrong day/month if the input was meant as US format.
- Rollback strategy: remove the `date` field.
