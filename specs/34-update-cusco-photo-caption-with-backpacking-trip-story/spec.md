# Spec: Update Cusco photo caption with backpacking trip story

> Issue: #34 — https://github.com/bedomax/bedomax.com/issues/34
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `cusco` caption "Cusco desde el cerro" / "Cusco from the hill" with Bedo's story of his backpacking trip, walking without hurry.

## 2. Problem / Goal

The gallery caption is only a scene title. Bedo asked for the backpacking story, and he opened with Cusco.

## 3. Proposed Solution

Keep the photo id, slug, date `2013-12-29`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Cusco, mi viaje de mochilero, caminando sin apuro.`

English caption:

`Cusco, my backpacking trip, walking without hurry.`

## 4. Architecture Decisions

### AD-1: Start with Cusco and keep the backpacking line

- **Context**: Bedo opened with "Cusco". The old caption described the viewpoint, not the trip.
- **Decision**: Use his line as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Cusco desde el cerro" as the opening. The photo already shows the city from the hill, and Bedo asked for the backpacking story.
- **Consequences / trade-offs**: The gallery caption names the trip instead of the viewpoint.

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
| 1 | `lib/messages.ts` | Update EN and ES `cusco` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption. The short SEO title stays "Cusco from the hill" / "Cusco desde el cerro".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/cusco` in English and Spanish. Date remains 12/29/2013 in EN and 29/12/2013 in ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore "Cusco desde el cerro" / "Cusco from the hill".
