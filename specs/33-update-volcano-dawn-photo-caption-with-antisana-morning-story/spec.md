# Spec: Update volcano-dawn photo caption with Antisana morning story

> Issue: #33 — https://github.com/bedomax/bedomax.com/issues/33
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the `volcano-dawn` caption "Volcán a la primera luz" / "Volcano at first light" with Bedo's story of waking at 5:30 am to go to the Amazon, and Antisana greeting him good morning on the way.

## 2. Problem / Goal

The current caption never names the volcano. Bedo selected this photo and said it is Antisana, seen on the road to the Amazon.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-09-09`, and image files. Update localized titles and SEO titles in `lib/messages.ts`, plus the English fallback title and alt text in `lib/photography.ts`.

Spanish caption:

`Me levanté a las 5:30 am para ir a la Amazonía. En el camino, el Antisana me saluda con los buenos días.`

English caption:

`I woke up at 5:30 am to go to the Amazon. On the way, Antisana greets me good morning.`

SEO titles:

- EN: `Antisana at first light`
- ES: `Antisana a la primera luz`

Alt text:

`Antisana, a snow-capped volcano at golden hour above grassy hills.`

Bedo's note used "Me levante" and "Amazonia". The caption uses "Me levanté" and "Amazonía".

## 4. Architecture Decisions

### AD-1: Name Antisana in the caption, SEO title, and alt text

- **Context**: The old caption called it only "a volcano". Bedo named Antisana.
- **Decision**: Use his morning story as the caption, and name Antisana in the page title and alt text.
- **Alternatives considered**: Change only the caption and leave "Volcano at first light" as the SEO title. The photo page heading would then hide the volcano name.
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
| 1 | `lib/messages.ts` | Update EN and ES `volcano-dawn` titles and SEO titles |
| 2 | `lib/photography.ts` | Update fallback title and alt text |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page title, heading, and description follow the Antisana story.
- Core Web Vitals considerations: none.
- URL / redirect changes: none. The slug stays `/photography/volcano-dawn`.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/volcano-dawn` in English and Spanish. Date remains 09/09/2022 in EN and ES.

## 9. Risks & Rollback

- Risks: SEO title change for this photo page.
- Rollback: restore "Volcán a la primera luz" / "Volcano at first light" and the previous alt text.
