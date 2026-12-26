# Spec: Update the Titicaca family photo caption

> Issue: #104 — https://github.com/bedomax/bedomax.com/issues/104
> Type: fix
> Branch: `fix/104-update-the-titicaca-family-photo-caption`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the Titicaca family photo caption with the owner's story about walking on Isla del Sol and talking with Aymara families.

## 2. Problem / Goal

The current caption is:

`27/12/2013 — Familia junto al lago Titicaca`

The owner asked to use:

`CAminando por la isla del sol las familias aymaras capturaban mi atención, mi abuela era de origen aymara, asi que estaba ilusionado de conversar con ellos.`

The current caption only names the scene. The new text tells why the families mattered to him.

## 3. Proposed Solution

- Keep the existing date prefix in the gallery and photo page.
- Set the Spanish title to: `Caminando por la Isla del Sol, las familias aymaras capturaban mi atención. Mi abuela era de origen aymara, así que estaba ilusionado de conversar con ellos.`
- Set the English title to: `Walking on Isla del Sol, Aymara families caught my attention. My grandmother was of Aymara origin, so I was excited to talk with them.`
- Update the matching English fallback title in `lib/photography.ts`.
- Update the short SEO titles to match the new story.
- Leave the photo, date, category, and alt text unchanged.

## 4. Architecture Decisions

### AD-1: Keep the date and replace only the story

- **Context**: The gallery already prefixes captions with the photo date.
- **Decision**: Replace the title text and keep the date rendering as it is.
- **Alternatives considered**: Put the date inside the new caption text.
- **Consequences / trade-offs**: The caption still starts with `27/12/2013 —`.

### AD-2: Correct the requested Spanish wording

- **Context**: The requested text has `CAminando`, `isla del sol`, and `asi`.
- **Decision**: Publish the corrected Spanish caption above.
- **Alternatives considered**: Keep the original spelling exactly as written.
- **Consequences / trade-offs**: The caption stays readable in Spanish.

## 5. Scope

**In scope:**

- Titicaca family caption in Spanish and English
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
- Open `/photography/titicaca-family` and confirm the same caption
- Switch to English and confirm the translated caption
- Confirm the date still appears before the text

## 9. Risks & Rollback

- Risks: the longer caption wraps onto more lines in the gallery
- Rollback: restore the previous Titicaca family titles
