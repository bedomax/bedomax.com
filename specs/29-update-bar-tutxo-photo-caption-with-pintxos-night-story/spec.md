# Spec: Update Bar Tutxo photo caption with pintxos night story

> Issue: #29 — https://github.com/bedomax/bedomax.com/issues/29
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `bar-tutxo` caption "Noche en el Bar Tutxo" / "Night outside Bar Tutxo" with Bedo's story of ending a long mountain day drinking outside a bar and eating pintxos, surprised by such a beautiful town so close to the mountains.

## 2. Problem / Goal

The gallery caption is only a scene title. Bedo asked for the story of that night so the photo reads like the other photography captions.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-01-23`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Después de un día largo de montaña, terminamos bebiendo afuera de un bar y comiendo pintxos. Estaba sorprendido de tener un pueblo tan bonito tan cerca de la montaña.`

English caption:

`After a long day in the mountains, we ended up drinking outside a bar and eating pintxos. I was surprised to find such a beautiful town so close to the mountains.`

## 4. Architecture Decisions

### AD-1: Replace the short title with the story

- **Context**: Other recent photography captions are first-person stories. This photo is still a one-line scene title.
- **Decision**: Use Bedo's story as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Noche en el Bar Tutxo" as the opening line. The photo already shows the bar sign, and Bedo asked for the mountain-day story.
- **Consequences / trade-offs**: The gallery caption becomes longer, matching nearby photos.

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
| 1 | `lib/messages.ts` | Update EN and ES `bar-tutxo` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new story caption. The short SEO title stays "Night outside Bar Tutxo" / "Noche en el Bar Tutxo".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/bar-tutxo` in English and Spanish. Date remains 01/23/2022 in EN and 23/01/2022 in ES.

## 9. Risks & Rollback

- Risks: longer caption on the gallery card.
- Rollback: restore "Noche en el Bar Tutxo" / "Night outside Bar Tutxo".
