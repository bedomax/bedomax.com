# Spec: Update Basque Pyrenees alpine snow photo caption

> Issue: #22 — https://github.com/bedomax/bedomax.com/issues/22
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short "Alpine snow and blue sky" caption on `alpine-snow` with Bedo's story about visiting the Basque Pyrenees, his friendship with Basque people, and the incredible snow.

## 2. Problem / Goal

The current caption is only a label. Bedo supplied the real story in Spanish. The gallery, lightbox, and photo page should show that story in Spanish and English.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-01-22`, and image files. Update localized titles and SEO titles in `lib/messages.ts`, plus the English fallback title and alt text in `lib/photography.ts`.

Spanish caption, lightly cleaned:

`Un viaje a los Pirineos vascos. Tengo mucha amistad con los vascos, y visitar esos Pirineos fue como un sueño. La nieve fue increíble.`

English caption:

`A trip to the Basque Pyrenees. I have a deep friendship with the Basque people, and visiting those mountains was like a dream. The snow was incredible.`

SEO titles:

- EN: `Basque Pyrenees in snow`
- ES: `Nieve en los Pirineos vascos`

## 4. Architecture Decisions

### AD-1: Keep the existing date and slug

- **Context**: The photo already has date `2022-01-22` and slug `alpine-snow`.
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
| 1 | `lib/messages.ts` | Update EN and ES `alpine-snow` titles and SEO titles |
| 2 | `lib/photography.ts` | Update fallback title and alt |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page title becomes "Basque Pyrenees in snow" / "Nieve en los Pirineos vascos"; description follows the new caption.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/alpine-snow` in English and Spanish. Date remains 01/22/2022 in EN and 22/01/2022 in ES.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore the previous short titles.
