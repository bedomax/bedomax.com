# Spec: Update green-ridge photo caption with Reventador ash plume

> Issue: #28 — https://github.com/bedomax/bedomax.com/issues/28
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the `green-ridge` caption "Nube sobre la loma verde" / "Cloud on the green ridge" with Bedo's Amazon story: he captured Reventador volcano sending a plume of volcanic ash.

## 2. Problem / Goal

The current caption and alt text describe a cloud resting on a green ridge. Bedo selected this photo and said the white plume is volcanic ash from Reventador.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-09-09`, and image files. Update localized titles and SEO titles in `lib/messages.ts`, plus the English fallback title and alt text in `lib/photography.ts`.

Spanish caption:

`Viajé mucho por la Amazonía. Aquí capturé el momento en que el volcán Reventador envía una fumarola de ceniza volcánica.`

English caption:

`I traveled a lot through the Amazon. Here I captured the moment when Reventador volcano sends a plume of volcanic ash.`

SEO titles:

- EN: `Reventador ash plume`
- ES: `Fumarola del Reventador`

Alt text:

`A white plume of volcanic ash rising from Reventador behind a lush green forested ridge under a blue sky.`

Bedo's note used "Viaje mucho por la Amazonias". The caption uses "Viajé mucho por la Amazonía".

## 4. Architecture Decisions

### AD-1: Correct the place and the plume

- **Context**: The photo shows a white plume rising behind a forested ridge. The old caption treated that plume as a cloud.
- **Decision**: Use Bedo's Reventador story as the caption, and update SEO titles and alt text so they no longer call the plume a cloud.
- **Alternatives considered**: Change only the caption and leave "Cloud on the green ridge" as the SEO title. The photo page heading would then contradict the story.
- **Consequences / trade-offs**: The page title and heading change with the caption.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions and SEO titles
- `lib/photography.ts` English fallback title and alt text

**Out of scope:**

- Date, slug, or image file changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `green-ridge` titles and SEO titles |
| 2 | `lib/photography.ts` | Update fallback title and alt text |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page title, heading, and description follow the Reventador story.
- Core Web Vitals considerations: none.
- URL / redirect changes: none. The slug stays `/photography/green-ridge`.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/green-ridge` in English and Spanish. Date remains 09/09/2022 in EN and ES.

## 9. Risks & Rollback

- Risks: SEO title change for this photo page.
- Rollback: restore "Nube sobre la loma verde" / "Cloud on the green ridge" and the previous alt text.
