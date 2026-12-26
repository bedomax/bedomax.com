# Spec: Update the market mural photo caption

> Issue: #100 — https://github.com/bedomax/bedomax.com/issues/100
> Type: fix
> Branch: `fix/100-update-the-market-mural-photo-caption`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the market mural photo caption with the owner's story about a fair at the open-air mural in Santiago, Chile.

## 2. Problem / Goal

The owner selected this gallery caption:

`24/02/2019 — Un día de feria bajo un mural de una niña en un edificio rojo.`

and asked to use:

`Feria en el mural de cielo abierto em Santiago de Chile`

The current caption only describes the picture. The new text names the fair and the place.

## 3. Proposed Solution

- Keep the existing date prefix in the gallery and photo page.
- Set the Spanish title to: `Feria en el mural de cielo abierto en Santiago de Chile.`
- Set the English title to: `A market at the open-air mural in Santiago, Chile.`
- Update the matching English fallback title in `lib/photography.ts`.
- Update the short SEO titles to match the new story.
- Leave the photo, date, category, and alt text unchanged.

## 4. Architecture Decisions

### AD-1: Keep the date and replace only the story

- **Context**: The gallery already prefixes captions with the photo date.
- **Decision**: Replace the title text and keep the date rendering as it is.
- **Alternatives considered**: Put the date inside the new caption text.
- **Consequences / trade-offs**: The caption still starts with `24/02/2019 —`.

### AD-2: Correct the requested Spanish wording

- **Context**: The requested text uses `em` instead of `en`.
- **Decision**: Publish `Feria en el mural de cielo abierto en Santiago de Chile.`
- **Alternatives considered**: Keep the typo exactly as written.
- **Consequences / trade-offs**: The caption stays readable in Spanish.

## 5. Scope

**In scope:**

- Market mural caption in Spanish and English
- Matching SEO title for that photo

**Out of scope:**

- Other photo captions
- Changing the photo file or category
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES title and seoTitle |
| 2 | `lib/photography.ts` | Update the English fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Photo page description will use the new caption
- No URL changes

## 8. Test Plan

- Open `/photography` in Spanish and confirm the new caption under that photo
- Open `/photography/market-mural` and confirm the same caption
- Switch to English and confirm the translated caption
- Confirm the date still appears before the text

## 9. Risks & Rollback

- Risks: none expected; the new caption is shorter than the current one
- Rollback: restore the previous market mural titles
