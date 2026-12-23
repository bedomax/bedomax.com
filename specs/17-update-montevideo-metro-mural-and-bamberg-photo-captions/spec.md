# Spec: Update Montevideo, metro, mural, and Bamberg photo captions

> Issue: #17 — https://github.com/bedomax/bedomax.com/issues/17
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace four city photography captions with Bedo's stories for Palacio Salvo, the Santiago metro, the Philadelphia mural, and the Bamberg town hall. Existing dates stay.

## 2. Problem / Goal

These captions are still short labels. Bedo supplied the real stories in Spanish. The site must show those stories in Spanish and English.

## 3. Proposed Solution

Keep photo ids, slugs, dates, and image files. Update localized titles in `lib/messages.ts` and English fallback titles in `lib/photography.ts`. Update the Santiago metro alt text because the photo is Bellas Artes, not Vicuña Mackenna.

Spanish titles keep Bedo's wording, with light spelling fixes: Montevideo, sorprendidos, Línea, Bellas Artes, tenía, Valparaíso, cumplí, pagué, viajé, Alemania.

## 4. Architecture Decisions

### AD-1: Keep the existing dates

- **Context**: Bedo included the current dates in each caption line.
- **Decision**: Change titles and the metro alt. Do not change dates.
- **Alternatives considered**: Rewrite dates. They already match.
- **Consequences / trade-offs**: Captions continue to render as `date — title`.

### AD-2: Store bilingual titles in messages

- **Context**: Gallery and lightbox captions come from `messages(locale).photography.photos`.
- **Decision**: Update both EN and ES entries.
- **Alternatives considered**: Spanish only.
- **Consequences / trade-offs**: Both locales stay complete.

## 5. Scope

**In scope:**

- EN/ES titles for `montevideo-salvo`, `santiago-metro`, `philly-mural`, and `bamberg-rathaus`
- English catalog titles
- Santiago metro alt text

**Out of scope:**

- Other photo captions
- Image files, layout, filters, or paging
- Changing dates or slugs

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace EN and ES titles for the four photos |
| 2 | `lib/photography.ts` | Replace English titles; update metro alt |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: the four photo pages pick up the new titles. The metro page description uses the new alt.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES, cities filter, lightbox, and the four photo pages. Confirm dates remain and captions wrap cleanly.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: longer captions wrap to more lines.
- Rollback strategy: revert the title and alt strings.
