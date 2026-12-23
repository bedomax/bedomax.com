# Spec: Update Quito Rucu Pichincha photo caption

> Issue: #14 — https://github.com/bedomax/bedomax.com/issues/14
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `seated-ridge` photography caption with Bedo's story of a mini-summer in Quito, with the back of Rucu Pichincha in the background. Keep the date added in #13.

## 2. Problem / Goal

The current caption is generic (`Facing the range` / `Frente a la cordillera`). Bedo selected that caption and supplied the real story in Spanish. The site must show that story in Spanish and a matching English caption. The date `2025-01-02` stays.

## 3. Proposed Solution

Keep the photo id, slug, date, image files, and category. Update the localized titles in `lib/messages.ts` and the English fallback title/alt in `lib/photography.ts`.

Spanish title (Bedo's wording, with the mountain name capitalized):

`Aprovechando un mini-verano después de muchas lluvias en la ciudad de Quito, de fondo la espalda de Rucu Pichincha`

English title:

`Making the most of a mini-summer after many rains in Quito, with the back of Rucu Pichincha in the background`

Update `alt` so it names Rucu Pichincha while remaining a visual description.

## 4. Architecture Decisions

### AD-1: Keep the existing date

- **Context**: Issue #13 added `date: "2025-01-02"` to this photo.
- **Decision**: Change only titles and alt text. Keep the date.
- **Alternatives considered**: Remove the date. Bedo did not ask for that.
- **Consequences / trade-offs**: Captions render as `date — title`.

### AD-2: Store bilingual titles in messages

- **Context**: Gallery and lightbox captions come from `messages(locale).photography.photos`.
- **Decision**: Update both EN and ES entries. Keep `lib/photography.ts` title in English as the catalog fallback.
- **Alternatives considered**: Spanish only.
- **Consequences / trade-offs**: Both locales stay complete.

## 5. Scope

**In scope:**

- EN/ES titles for `seated-ridge`
- English catalog title and alt text
- Gallery caption, lightbox caption, and photo-page metadata

**Out of scope:**

- Changing the date
- Other photo captions
- Image files, layout, filters, or paging
- Changing the slug

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace EN and ES `seated-ridge` titles |
| 2 | `lib/photography.ts` | Replace English title and alt; keep the date |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: `/photography/seated-ridge` title, description, Open Graph, and Twitter tags pick up the new title and alt.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES; open the photo modal; open `/photography/seated-ridge`. Confirm the date remains and the new caption wraps cleanly.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: the longer caption wraps to more lines in the two-column gallery.
- Rollback strategy: revert the title and alt strings.
