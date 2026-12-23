# Spec: Update summit-line photo caption with Barcelona mountain club story

> Issue: #26 — https://github.com/bedomax/bedomax.com/issues/26
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `summit-line` caption "Fila de montañistas en la niebla" / "Line of climbers in the fog" with Bedo's story of taking mountain courses with a Barcelona mountain club in the Catalan Pyrenees.

## 2. Problem / Goal

The gallery caption is only a scene description. Bedo asked for the story behind the photo so it reads like the other photography captions.

## 3. Proposed Solution

Keep the photo id, slug, SEO titles, alt text, and image files. This photo has no date; leave it undated. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Con el club de montaña de Barcelona hice cursos para mejorar mis habilidades en la montaña, disfrutando de los Pirineos catalanes.`

English caption:

`With the Barcelona mountain club I took courses to improve my mountain skills, enjoying the Catalan Pyrenees.`

Bedo's spoken note used "habildades" and "pirineos catalanes". The caption uses "habilidades" and "Pirineos catalanes".

## 4. Architecture Decisions

### AD-1: Replace the short title with the story

- **Context**: Other recent photography captions are first-person stories. This photo is still a one-line scene title.
- **Decision**: Use Bedo's story as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Fila de montañistas en la niebla" as the opening line. The photo already shows the line of climbers, and Bedo asked for the club and Pyrenees story.
- **Consequences / trade-offs**: The gallery caption becomes longer, matching nearby mountain photos.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions
- `lib/photography.ts` English fallback title

**Out of scope:**

- Adding a date
- Slug, SEO title, or alt-text changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `summit-line` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new story caption. The short SEO title stays "Climbers in the fog" / "Montañistas en la niebla".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/summit-line` in English and Spanish. The photo remains undated.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore "Fila de montañistas en la niebla" / "Line of climbers in the fog".
