# Spec: Start Philadelphia mural caption with Philly murals

> Issue: #23 — https://github.com/bedomax/bedomax.com/issues/23
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Change the `philly-mural` caption so it starts with "Los murales de Philly" in Spanish. Keep the rest of Bedo's Philadelphia story and the existing date.

## 2. Problem / Goal

The current caption starts with "El mural". Bedo asked for the opening "Los murales de Philly".

## 3. Proposed Solution

Keep the photo id, slug, date `2023-10-15`, SEO titles, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Los murales de Philly. Estuve en Filadelfia por 3 meses, tenía una bicicleta, vi mucho arte callejero que me hizo recordar Valparaíso.`

English caption:

`The Philly murals. I was in Philadelphia for 3 months, I had a bicycle, and I saw a lot of street art that reminded me of Valparaíso.`

## 4. Architecture Decisions

### AD-1: Change only the opening

- **Context**: Bedo asked for a new opening line, not a new story.
- **Decision**: Replace "El mural" / "The mural" and keep the rest of the caption.
- **Alternatives considered**: Rewrite the whole caption. The existing story already matches the photo.
- **Consequences / trade-offs**: The date and SEO title stay the same.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions
- `lib/photography.ts` English fallback title

**Out of scope:**

- Date, slug, or SEO title changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `philly-mural` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption opening.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/philly-mural` in English and Spanish. Date remains 10/15/2023 in EN and 15/10/2023 in ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore the previous opening.
