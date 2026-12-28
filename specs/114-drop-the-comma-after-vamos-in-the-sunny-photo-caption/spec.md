# Spec: Drop the comma after Vamos in the Sunny photo caption

> Issue: #114 — https://github.com/bedomax/bedomax.com/issues/114
> Type: fix
> Branch: `fix/114-drop-the-comma-after-vamos-in-the-sunny-photo-caption`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Update the snow-trail photo caption so the Spanish opening reads `Vamos Sunny,` instead of `Vamos, Sunny,`.

## 2. Problem / Goal

The current Spanish caption is:

`Vamos, Sunny, estamos haciendo cumbre en el Puigmal, a 2909 msnm.`

The owner asked to change the opening to:

`Vamos Sunny,`

The extra comma after `Vamos` is the only requested change.

## 3. Proposed Solution

- Keep the photo, date, category, alt text, SEO titles, and English caption unchanged.
- Spanish: replace `Vamos, Sunny,` with `Vamos Sunny,`.

Final Spanish caption:

`Vamos Sunny, estamos haciendo cumbre en el Puigmal, a 2909 msnm.`

English stays:

`Come on, Sunny, we're going for the summit of Puigmal, at 2,909 meters.`

## 4. Architecture Decisions

### AD-1: Change only the Spanish opening

- **Context**: The owner sent the Spanish phrase, not an English rewrite.
- **Decision**: Remove the comma after `Vamos` in Spanish and leave the English caption as it is.
- **Alternatives considered**: Also drop the comma after `Come on` in English.
- **Consequences / trade-offs**: English keeps the comma that belongs after `Come on`.

## 5. Scope

**In scope:**

- Spanish `snow-trail` caption in `lib/messages.ts`

**Out of scope:**

- English caption
- Other photo captions
- Changing the photo file, date, or category
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update the Spanish `snow-trail` title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Photo page description will use the new Spanish opening
- SEO title stays `Senda en la nieve, Cataluña`
- No URL changes

## 8. Test Plan

- Open `/photography/snow-trail` in Spanish and confirm `Vamos Sunny,`
- Confirm the old `Vamos, Sunny,` is gone
- Switch to English and confirm the English caption is unchanged
- Open `/photography` and confirm the same Spanish caption under that photo

## 9. Risks & Rollback

- Risks: none beyond a one-character caption change
- Rollback: restore the previous Spanish snow-trail title
