# Spec: Update Wallberg chapel photo caption with German winter trek story

> Issue: #31 — https://github.com/bedomax/bedomax.com/issues/31
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `wallberg-chapel` caption "Capilla en el Wallberg" / "Chapel on the Wallberg" with Bedo's story of trekking in the German winter, a hiking culture different from what he knew, and another ecosystem for him.

## 2. Problem / Goal

The gallery caption is only a scene title. Bedo asked for the story of that winter trek so the photo reads like the other photography captions.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-03-06`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Haciendo trekking en el invierno alemán. Una cultura de senderismo diferente a lo que conocía, y otro ecosistema para mí.`

English caption:

`Trekking in the German winter. A hiking culture different from what I knew, and another ecosystem for me.`

Bedo's note used "conocia". The caption uses "conocía".

## 4. Architecture Decisions

### AD-1: Replace the short title with the story

- **Context**: Other recent photography captions are first-person stories. This photo is still a one-line scene title.
- **Decision**: Use Bedo's story as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Capilla en el Wallberg" as the opening line. The photo already shows the chapel, and Bedo asked for the winter-trek story.
- **Consequences / trade-offs**: The gallery caption becomes longer, matching nearby mountain photos.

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
| 1 | `lib/messages.ts` | Update EN and ES `wallberg-chapel` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new story caption. The short SEO title stays "Chapel on the Wallberg" / "Capilla en el Wallberg".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/wallberg-chapel` in English and Spanish. Date remains 03/06/2022 in EN and 06/03/2022 in ES.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore "Capilla en el Wallberg" / "Chapel on the Wallberg".
