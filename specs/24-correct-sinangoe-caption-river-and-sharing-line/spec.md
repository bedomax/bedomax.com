# Spec: Correct Sinangoe caption river and sharing line

> Issue: #24 — https://github.com/bedomax/bedomax.com/issues/24
> Type: fix
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Correct the `village-court` caption. Bedo clarified that Sinangoe is near the Aguarico River, and that after soccer they spent time sharing with the community.

## 2. Problem / Goal

The current caption says "cerca de Agua Viva" and stops at playing soccer. Bedo corrected the place name and added the sharing moment.

## 3. Proposed Solution

Keep the photo id, slug, date, SEO titles, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Un viaje a la comunidad de Sinangoe, en Sucumbíos, cerca del río Aguarico. Estuvimos jugando fútbol con la gente. Después estuvimos con la comunidad, compartiendo. Tengo muchos recuerdos de jugar fútbol con una comunidad en la Amazonía.`

English caption:

`A trip to the Sinangoe community in Sucumbíos, near the Aguarico River. We played soccer with the people there. Afterward we spent time with the community, sharing together. I have many memories of playing soccer with a community in the Amazon.`

"Agua Rico" is written as Aguarico, the river in Sucumbíos.

## 4. Architecture Decisions

### AD-1: Correct the existing story in place

- **Context**: The caption was added in issue #21 from an earlier spoken note.
- **Decision**: Replace Agua Viva with the Aguarico River and add the sharing line.
- **Alternatives considered**: Keep Agua Viva. Bedo corrected it.
- **Consequences / trade-offs**: The gallery caption gets one sentence longer.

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
| 1 | `lib/messages.ts` | Update EN and ES `village-court` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the corrected caption.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/village-court` in English and Spanish.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore the previous Sinangoe caption.
