# Spec: Update Sinangoe village court photo caption

> Issue: #21 — https://github.com/bedomax/bedomax.com/issues/21
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short "Court under the roof" caption on `village-court` with Bedo's story about visiting the Sinangoe community in Sucumbíos, near Agua Viva, and playing soccer with people in the Amazon.

## 2. Problem / Goal

The current caption is only a label. Bedo supplied the real story in Spanish. The gallery, lightbox, and photo page should show that story in Spanish and English.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-09-09`, and image files. Update localized titles and SEO titles in `lib/messages.ts`, plus the English fallback title and alt text in `lib/photography.ts`.

Spanish caption, lightly cleaned:

`Un viaje a la comunidad de Sinangoe, en Sucumbíos, cerca de Agua Viva. Estuvimos jugando fútbol con la gente. Tengo muchos recuerdos de jugar fútbol con una comunidad en la Amazonía.`

English caption:

`A trip to the Sinangoe community in Sucumbíos, near Agua Viva. We played soccer with the people there. I have many memories of playing soccer with a community in the Amazon.`

SEO titles:

- EN: `Soccer in Sinangoe`
- ES: `Fútbol en Sinangoe`

## 4. Architecture Decisions

### AD-1: Keep the existing date and slug

- **Context**: The photo already has date `2022-09-09` and slug `village-court`.
- **Decision**: Change captions, SEO titles, and alt text only.
- **Alternatives considered**: Rename the slug. That would change a public URL already in the sitemap.
- **Consequences / trade-offs**: The public URL stays stable while the story becomes specific.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions and SEO titles
- `lib/photography.ts` English fallback title and alt

**Out of scope:**

- Date changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `village-court` titles and SEO titles |
| 2 | `lib/photography.ts` | Update fallback title and alt |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page title becomes "Soccer in Sinangoe" / "Fútbol en Sinangoe"; description follows the new caption.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/village-court` in English and Spanish. Date remains 09/09/2022 in EN and 09/09/2022 in ES.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore the previous short titles.
