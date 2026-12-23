# Spec: Update Eastern Market photo caption with Detroit story

> Issue: #25 — https://github.com/bedomax/bedomax.com/issues/25
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `detroit-market` caption "Eastern Market" with Bedo's Detroit story: living near a climbing gym, being close to the market, the history of the area, market Saturdays, and capturing an old American car on his last photo.

## 2. Problem / Goal

The gallery caption is only the place name. Bedo asked for the full story so the photo reads like the other photography captions.

## 3. Proposed Solution

Keep the photo id, slug, date `2024-11-09`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Estuve en Detroit, viviendo cerca de un gimnasio de escalada. Tuve la suerte de estar muy cerca de Eastern Market: la zona tiene mucha historia, y disfruté los sábados de mercado. Esta fue mi última foto, y justo capturé un auto americano antiguo.`

English caption:

`I was living in Detroit near a climbing gym, and I was lucky to be very close to Eastern Market. The area has a lot of history, and I enjoyed market Saturdays. This was my last photo, and I just captured an old American car.`

Bedo's spoken note used "gym de escalada", "disfruta", and "iamgen". The caption uses "gimnasio de escalada", past-tense "disfruté", and "imagen".

## 4. Architecture Decisions

### AD-1: Replace the short title with the story

- **Context**: Other recent photography captions are first-person stories. This photo is still a one-line place name.
- **Decision**: Use Bedo's story as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Eastern Market" as the opening line. The story already names the market, and the photo itself shows the Eastern Market sign.
- **Consequences / trade-offs**: The gallery caption becomes longer, matching nearby city photos.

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
| 1 | `lib/messages.ts` | Update EN and ES `detroit-market` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new story caption. The short SEO title stays "Eastern Market in Detroit" / "Eastern Market en Detroit".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/detroit-market` in English and Spanish. Date remains 11/09/2024 in EN and 09/11/2024 in ES.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore "Eastern Market".
