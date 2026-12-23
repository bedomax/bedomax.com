# Spec: Update Philadelphia night photo caption

> Issue: #20 — https://github.com/bedomax/bedomax.com/issues/20
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short "City at night" caption on `philly-night` with Bedo's story: he always rode his bike to the climbing gym, crossed a bridge, and always had this night view of Philadelphia.

## 2. Problem / Goal

The current caption is only a label. Bedo supplied the real story in Spanish. The gallery, lightbox, and photo page should show that story in Spanish and English.

## 3. Proposed Solution

Keep the photo id, slug, date `2023-10-18`, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`. Keep the short SEO titles. Update the alt text so it mentions the bridge view of the skyline.

Spanish caption, lightly cleaned:

`Siempre iba al gimnasio de escalada en bicicleta y pasaba por un puente. Siempre tenía esta vista en la noche.`

English caption:

`I always rode my bike to the climbing gym and crossed a bridge. I always had this view at night.`

## 4. Architecture Decisions

### AD-1: Keep the existing date and SEO title

- **Context**: The photo already has date `2023-10-18` and SEO titles "Philadelphia at night" / "Filadelfia de noche".
- **Decision**: Change the visible caption and alt text only.
- **Alternatives considered**: Rename the slug or SEO title. The current SEO title already names the city and the night view.
- **Consequences / trade-offs**: Search titles stay short while the gallery shows the story.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions
- `lib/photography.ts` English fallback title and alt

**Out of scope:**

- Date changes
- Other undated photos
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `philly-night` titles |
| 2 | `lib/photography.ts` | Update fallback title and alt |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/philly-night` in English and Spanish. Date remains 10/18/2023 in EN and 18/10/2023 in ES.

## 9. Risks & Rollback

- Risks: caption length on the gallery card.
- Rollback: restore the previous short titles.
