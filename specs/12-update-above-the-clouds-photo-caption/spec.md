# Spec: Update above-the-clouds photo caption

> Issue: #12 — https://github.com/bedomax/bedomax.com/issues/12
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `above-clouds` photography caption with Bedo's story of the day before Chimborazo, before reaching base camp. The photo stays undated.

## 2. Problem / Goal

The current caption is generic (`Above the clouds` / `Sobre las nubes`). Bedo selected that caption on `/photography` and supplied the real story in Spanish. He also asked to remove the date from metadata. The catalog currently has no `date` on this photo, and the JPEG files have no EXIF. The visible caption and page metadata must use the new story and must not show a date.

## 3. Proposed Solution

Keep the photo id, slug, image files, and category. Do not add a `date` field. Update the localized titles in `lib/messages.ts` and the English fallback title/alt in `lib/photography.ts`.

Spanish title (Bedo's wording):

`Un día antes del Chimborazo antes de llegar al campo base, una buena vista para pensar en hacer cumbre.`

English title:

`The day before Chimborazo, before reaching base camp, a good view to think about going for the summit.`

Update `alt` so it still describes the image and can mention the Chimborazo approach.

## 4. Architecture Decisions

### AD-1: Keep the photo undated

- **Context**: Bedo asked to remove the date from metadata. This photo has no catalog date and no EXIF date.
- **Decision**: Leave `date` unset. Do not invent `2023-07-21` from the Chimborazo photo date.
- **Alternatives considered**: Add the day before the Chimborazo climb (`2023-07-22`). That would contradict the request to remove the date.
- **Consequences / trade-offs**: Gallery and lightbox captions show only the story.

### AD-2: Store bilingual titles in messages

- **Context**: Gallery and lightbox captions come from `messages(locale).photography.photos`.
- **Decision**: Update both EN and ES entries. Keep `lib/photography.ts` title in English as the catalog fallback.
- **Alternatives considered**: Spanish only.
- **Consequences / trade-offs**: Both locales stay complete.

## 5. Scope

**In scope:**

- EN/ES titles for `above-clouds`
- English catalog title and alt text
- Confirm no date appears in gallery, lightbox, or photo-page metadata

**Out of scope:**

- Other photo captions
- Image files, layout, filters, or paging
- Changing the slug

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace EN and ES `above-clouds` titles |
| 2 | `lib/photography.ts` | Replace English title and alt; keep no date |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: `/photography/above-clouds` title, description, Open Graph, and Twitter tags pick up the new title and alt. No date is added.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES; open the photo modal; open `/photography/above-clouds`. Confirm the new caption and that no date is shown.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: the longer caption wraps to more lines in the two-column gallery.
- Rollback strategy: revert the title and alt strings.
