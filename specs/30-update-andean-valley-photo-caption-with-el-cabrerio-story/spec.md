# Spec: Update andean-valley photo caption with El Cabrerío story

> Issue: #30 — https://github.com/bedomax/bedomax.com/issues/30
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `andean-valley` caption "Rebaño en el valle alto" / "Herd in the high valley" with Bedo's story of El Cabrerío in the Cajón del Maipo, near San José volcano.

## 2. Problem / Goal

The gallery caption is only a scene title. Bedo asked for the place name and why he cares about this valley.

## 3. Proposed Solution

Keep the photo id, slug, alt text, and image files. This photo has no date; leave it undated. Update localized titles and SEO titles in `lib/messages.ts`, and the English fallback title in `lib/photography.ts`.

Spanish caption:

`El Cabrerío. Le tengo mucho cariño a este lugar, en el Cajón del Maipo, en la Cordillera de los Andes, cerca del volcán San José, donde venden excelente queso y hay buenas termas.`

English caption:

`El Cabrerío. I have a lot of affection for this place, in the Cajón del Maipo in the Andes, near San José volcano, where they sell excellent cheese and there are good hot springs.`

SEO titles:

- EN: `El Cabrerío`
- ES: `El Cabrerío`

Bedo's note used "Cajon de Maipo" and "Volcan San jose". The caption uses "Cajón del Maipo" and "volcán San José".

## 4. Architecture Decisions

### AD-1: Start with El Cabrerío and name the place

- **Context**: Bedo opened with "El Cabrerío". The old caption never named the valley.
- **Decision**: Start both captions with El Cabrerío, keep the rest of his story, and use El Cabrerío as the SEO title.
- **Alternatives considered**: Keep "Herd in the high valley" as the SEO title. The photo page heading would then hide the place name Bedo asked for.
- **Consequences / trade-offs**: The page title and heading change with the caption.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions and SEO titles
- `lib/photography.ts` English fallback title

**Out of scope:**

- Adding a date
- Slug or alt-text changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `andean-valley` titles and SEO titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page title, heading, and description follow El Cabrerío.
- Core Web Vitals considerations: none.
- URL / redirect changes: none. The slug stays `/photography/andean-valley`.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/andean-valley` in English and Spanish. The photo remains undated.

## 9. Risks & Rollback

- Risks: SEO title change for this photo page.
- Rollback: restore "Rebaño en el valle alto" / "Herd in the high valley".
