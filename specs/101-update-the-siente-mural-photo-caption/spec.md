# Spec: Update the Siente mural photo caption

> Issue: #101 — https://github.com/bedomax/bedomax.com/issues/101
> Type: fix
> Branch: `fix/101-update-the-siente-mural-photo-caption`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the Siente mural photo caption with the owner's story about a Latin America mural at the open-air museum in San Miguel.

## 2. Problem / Goal

The owner selected this gallery caption:

`24/02/2019 — Siente. Un mural circular grande que cubre el costado de un edificio.`

and asked to use:

`Mural de Latinoamerica en el muso de Cielo abierto en San miguel`

The current caption only describes the picture. The new text names the mural and the place.

## 3. Proposed Solution

- Keep the existing date prefix in the gallery and photo page.
- Set the Spanish title to: `Mural de Latinoamérica en el museo de cielo abierto en San Miguel.`
- Set the English title to: `A Latin America mural at the open-air museum in San Miguel.`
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

- **Context**: The requested text has spelling issues: `Latinoamerica`, `muso`, and `San miguel`.
- **Decision**: Publish `Mural de Latinoamérica en el museo de cielo abierto en San Miguel.`
- **Alternatives considered**: Keep the original spelling exactly as written.
- **Consequences / trade-offs**: The caption stays readable in Spanish.

## 5. Scope

**In scope:**

- Siente mural caption in Spanish and English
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
- Open `/photography/siente-mural` and confirm the same caption
- Switch to English and confirm the translated caption
- Confirm the date still appears before the text

## 9. Risks & Rollback

- Risks: none expected; the new caption is similar in length to the current one
- Rollback: restore the previous Siente mural titles
