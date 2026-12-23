# Spec: Update Naples street photo caption with coffee and pizza story

> Issue: #39 — https://github.com/bedomax/bedomax.com/issues/39
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `napoli-street` caption "Calle en Nápoles" / "Street in Naples" with Bedo's story of going into the city before or after climbing, for coffee, pizza, or calzone.

## 2. Problem / Goal

The gallery caption is only the place name. Bedo asked to add the climbing-day trip into Naples.

## 3. Proposed Solution

Keep the photo id, slug, date `2024-02-14`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Calle en Nápoles. Después de escalar, o antes, íbamos a la ciudad a buscar café o a comprar una pizza o un calzone.`

English caption:

`Street in Naples. After climbing, or before, we would go into the city for coffee or to buy a pizza or calzone.`

## 4. Architecture Decisions

### AD-1: Start with the Naples street line and keep the climbing-day story

- **Context**: Bedo opened with "Calle en Nápoles". The old caption was only the place name.
- **Decision**: Keep that opening and add the coffee, pizza, and calzone story in both languages. Keep the short SEO title.
- **Alternatives considered**: Replace the place name entirely. Bedo kept "Calle en Nápoles" at the start of the requested caption.
- **Consequences / trade-offs**: The gallery caption is longer and names the climbing-day trip into the city.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions
- `lib/photography.ts` English fallback title

**Out of scope:**

- Date, slug, SEO title, or alt-text changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `napoli-street` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption. The short SEO title stays "Street in Naples" / "Calle en Nápoles".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/napoli-street` in English and Spanish. Date remains 02/14/2024 in EN and 14/02/2024 in ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore "Calle en Nápoles" / "Street in Naples".
