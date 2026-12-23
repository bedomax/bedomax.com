# Spec: Update Cumbayá castle photo caption with Andean festival line

> Issue: #32 — https://github.com/bedomax/bedomax.com/issues/32
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the `cumbaya-castle` caption "Castillo encendido en las fiestas de Cumbayá" / "Castle lit for the Cumbayá festival" with Bedo's festival line: light the castle, an Andean party where the fireworks make people dance.

## 2. Problem / Goal

The gallery caption is only a scene title. Bedo asked for the spoken line from that Andean festival.

## 3. Proposed Solution

Keep the photo id, slug, date `2015-06-07`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Prendan el castillo. Fiesta andina donde los juegos artificiales hacen bailar.`

English caption:

`Light the castle. An Andean festival where the fireworks make you dance.`

## 4. Architecture Decisions

### AD-1: Use the festival line as the caption

- **Context**: Other recent photography captions are first-person stories or spoken lines. This photo is still a one-line scene title.
- **Decision**: Use Bedo's line as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Castillo encendido en las fiestas de Cumbayá" as the opening. The photo already shows the castle, and Bedo asked for the festival line.
- **Consequences / trade-offs**: The gallery caption no longer names Cumbayá; the photo page heading still does.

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
| 1 | `lib/messages.ts` | Update EN and ES `cumbaya-castle` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption. The short SEO title stays "Cumbayá festival castle" / "Castillo en Cumbayá".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/cumbaya-castle` in English and Spanish. Date remains 06/07/2015 in EN and ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore "Castillo encendido en las fiestas de Cumbayá" / "Castle lit for the Cumbayá festival".
