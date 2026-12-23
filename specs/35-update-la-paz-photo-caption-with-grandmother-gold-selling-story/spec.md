# Spec: Update La Paz photo caption with grandmother gold-selling story

> Issue: #35 — https://github.com/bedomax/bedomax.com/issues/35
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `la-paz` caption "La Paz desde arriba" / "La Paz from above" with Bedo's story of his grandmother, who lived in La Paz and sold gold.

## 2. Problem / Goal

The gallery caption is only a scene title. Bedo asked for the family story, and he opened with La Paz.

## 3. Proposed Solution

Keep the photo id, slug, date `2013-12-26`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`La Paz, aquí estuvo mi abuela y trabajó vendiendo oro. Tenía muchas memorias de ella en esta ciudad. Intenté visitar los lugares donde ella estuvo.`

English caption:

`La Paz, my grandmother lived here and worked selling gold. I had many memories of her in this city, and I tried to visit the places where she had been.`

Bedo's spoken note used "ellas". The caption uses "ella" because the only person named is his grandmother.

## 4. Architecture Decisions

### AD-1: Start with La Paz and keep the grandmother story

- **Context**: Bedo opened with "La Paz". The old caption described the viewpoint, not the family visit.
- **Decision**: Use his story as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "La Paz desde arriba" as the opening. The photo already shows the city from above, and Bedo asked for the grandmother story.
- **Consequences / trade-offs**: The gallery caption names the family visit instead of the viewpoint.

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
| 1 | `lib/messages.ts` | Update EN and ES `la-paz` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption. The short SEO title stays "La Paz from above" / "La Paz desde arriba".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/la-paz` in English and Spanish. Date remains 12/26/2013 in EN and 26/12/2013 in ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore "La Paz desde arriba" / "La Paz from above".
