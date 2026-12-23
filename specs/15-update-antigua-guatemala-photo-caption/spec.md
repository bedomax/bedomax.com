# Spec: Update Antigua Guatemala photo caption

> Issue: #15 — https://github.com/bedomax/bedomax.com/issues/15
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `volcano-town` photography caption with Bedo's story of flying a drone over Antigua Guatemala after visiting coffee growers, with Agua volcano in view. Keep the existing date.

## 2. Problem / Goal

The current caption is generic (`Town below the volcano` / `El pueblo bajo el volcán`). Bedo selected that caption on `/photography` and supplied the real story in Spanish. The site must show that story in Spanish and a matching English caption. The date `2026-07-17` stays.

## 3. Proposed Solution

Keep the photo id, slug, date, image files, and category. Update the localized titles in `lib/messages.ts` and the English fallback title/alt in `lib/photography.ts`.

Spanish title (Bedo's wording, with the missing accent on `volé`):

`Antigua Guatemala, después de visitar cafeteros volé el dron y ver el volcán del agua, si viviera en Guatemala viviría en Antigua.`

English title:

`Antigua Guatemala. After visiting coffee growers I flew the drone and saw Agua volcano. If I lived in Guatemala, I would live in Antigua.`

Update `alt` so it names Antigua and Agua volcano while remaining a visual description.

## 4. Architecture Decisions

### AD-1: Keep the existing date

- **Context**: The caption already shows `17/07/2026`.
- **Decision**: Change only titles and alt text. Keep `date: "2026-07-17"`.
- **Alternatives considered**: Remove the date. Bedo did not ask for that.
- **Consequences / trade-offs**: Captions continue to render as `date — title`.

### AD-2: Store bilingual titles in messages

- **Context**: Gallery and lightbox captions come from `messages(locale).photography.photos`.
- **Decision**: Update both EN and ES entries. Keep `lib/photography.ts` title in English as the catalog fallback.
- **Alternatives considered**: Spanish only.
- **Consequences / trade-offs**: Both locales stay complete.

## 5. Scope

**In scope:**

- EN/ES titles for `volcano-town`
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
| 1 | `lib/messages.ts` | Replace EN and ES `volcano-town` titles |
| 2 | `lib/photography.ts` | Replace English title and alt; keep the date |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: `/photography/volcano-town` title, description, Open Graph, and Twitter tags pick up the new title and alt.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES; open the photo modal; open `/photography/volcano-town`. Confirm the date remains and the new caption wraps cleanly.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: the longer caption wraps to more lines in the two-column gallery.
- Rollback strategy: revert the title and alt strings.
