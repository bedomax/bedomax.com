# Spec: Update the Vive tus sueños photo caption

> Issue: #99 — https://github.com/bedomax/bedomax.com/issues/99
> Type: fix
> Branch: `fix/99-update-the-vive-tus-suenos-photo-caption`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the Vive tus sueños photo caption with the owner's story about visiting the open-air mural in Santiago, Chile.

## 2. Problem / Goal

The owner selected this gallery caption:

`24/02/2019 — Vive tus sueños. Un mural en una esquina, con un ciclista pasando por delante.`

and asked to use:

`Visita al mural de cielo abierto en Santiago de Chile, un barrio popular con mucha arte en sus calles.`

The current caption only describes the picture. The new text tells where the visit happened.

## 3. Proposed Solution

- Keep the existing date prefix in the gallery and photo page.
- Set the Spanish title to: `Visita al mural de cielo abierto en Santiago de Chile, un barrio popular con mucho arte en sus calles.`
- Set the English title to: `A visit to the open-air mural in Santiago, Chile, a popular neighborhood with a lot of art in its streets.`
- Update the matching English fallback title in `lib/photography.ts`.
- Update the short SEO titles to match the new story.
- Leave the photo, date, and category unchanged.

## 4. Architecture Decisions

### AD-1: Keep the date and replace only the story

- **Context**: The gallery already prefixes captions with the photo date.
- **Decision**: Replace the title text and keep the date rendering as it is.
- **Alternatives considered**: Put the date inside the new caption text.
- **Consequences / trade-offs**: The caption still starts with `24/02/2019 —`.

## 5. Scope

**In scope:**

- Vive tus sueños caption in Spanish and English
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
- Open `/photography/vive-tus-suenos` and confirm the same caption
- Switch to English and confirm the translated caption
- Confirm the date still appears before the text

## 9. Risks & Rollback

- Risks: the longer caption wraps onto more lines in the gallery
- Rollback: restore the previous Vive tus sueños titles
