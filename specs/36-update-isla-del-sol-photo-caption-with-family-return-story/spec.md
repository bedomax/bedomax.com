# Spec: Update Isla del Sol photo caption with family return story

> Issue: #36 — https://github.com/bedomax/bedomax.com/issues/36
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `isla-del-sol` caption "Isla del Sol" with Bedo's story of disconnecting there and hoping to return with his family, Kayla and Anello Sol.

## 2. Problem / Goal

The gallery caption is only the place name. Bedo asked for the story of living simply on the island and returning with his family.

## 3. Proposed Solution

Keep the photo id, slug, date `2013-12-27`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`La Isla del Sol, el mejor lugar para desconectarse y vivir sin lujos. Espero regresar con mi familia, Kayla y Anello Sol.`

English caption:

`Isla del Sol, the best place to disconnect and live without luxuries. I hope to return with my family, Kayla and Anello Sol.`

## 4. Architecture Decisions

### AD-1: Start with Isla del Sol and keep the family line

- **Context**: Bedo opened with "La Isla del Sol". The old caption was only the place name.
- **Decision**: Use his story as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Isla del Sol" as the gallery caption. Bedo asked for the disconnecting and family-return story.
- **Consequences / trade-offs**: The gallery caption is longer and names Kayla and Anello Sol.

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
| 1 | `lib/messages.ts` | Update EN and ES `isla-del-sol` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption. The short SEO title stays "Isla del Sol".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/isla-del-sol` in English and Spanish. Date remains 12/27/2013 in EN and 27/12/2013 in ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore "Isla del Sol".
