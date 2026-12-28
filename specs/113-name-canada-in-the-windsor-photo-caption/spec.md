# Spec: Name Canada in the Windsor photo caption

> Issue: #113 — https://github.com/bedomax/bedomax.com/issues/113
> Type: fix
> Branch: `fix/113-name-canada-in-the-windsor-photo-caption`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Update the Detroit skyline photo caption so Windsor is named as Windsor, Canada, in Spanish and English.

## 2. Problem / Goal

The current Spanish caption says:

`Fui a Windsor para visitar a mi hermosa Kayla.`

The owner asked to change that to:

`Fui a Windsor, Canadá`

Windsor alone can be read as another city. Naming Canada makes the trip clear. The rest of the caption stays as it is.

## 3. Proposed Solution

- Keep the photo, date, category, alt text, and SEO titles unchanged.
- Spanish: replace `Fui a Windsor` with `Fui a Windsor, Canadá`.
- English: replace `I went to Windsor` with `I went to Windsor, Canada`.
- Publish `Canadá` with the standard Spanish spelling. The requested text used `Cánada`.
- Update the matching English fallback title in `lib/photography.ts`.

Final Spanish caption:

`Detroit desde el río. He estado 5 veces en Estados Unidos, pero mi ESTA fue cancelada por mi trabajo remoto. Fui a Windsor, Canadá para visitar a mi hermosa Kayla. Esta fue la vista de un lugar donde estuve, y al que ahora no puedo volver.`

Final English caption:

`Detroit from the river. I have been to the United States five times, but my ESTA was canceled because of my remote work. I went to Windsor, Canada to visit my beautiful Kayla. This was the view from a place where I was, and now I cannot go back.`

## 4. Architecture Decisions

### AD-1: Change only the place name

- **Context**: The owner sent the Windsor phrase, not a full caption rewrite.
- **Decision**: Insert `, Canadá` / `, Canada` after Windsor and leave the surrounding sentences unchanged.
- **Alternatives considered**: Rewrite the whole caption, or add Canada only in Spanish.
- **Consequences / trade-offs**: Both locales stay aligned, and the existing story remains.

### AD-2: Use the standard Spanish spelling

- **Context**: The requested text wrote `Cánada`.
- **Decision**: Publish `Canadá`.
- **Alternatives considered**: Keep the requested spelling exactly as written.
- **Consequences / trade-offs**: The caption stays readable in Spanish.

## 5. Scope

**In scope:**

- Detroit skyline caption in Spanish and English
- Matching English fallback title in `lib/photography.ts`

**Out of scope:**

- Other photo captions
- Changing the photo file, date, or category
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `detroit-skyline` titles |
| 2 | `lib/photography.ts` | Update the English fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Photo page description will include Canada in the caption
- SEO titles stay `Detroit from the river` / `Detroit desde el río`
- No URL changes

## 8. Test Plan

- Open `/photography/detroit-skyline` in Spanish and confirm `Fui a Windsor, Canadá`
- Switch to English and confirm `I went to Windsor, Canada`
- Open `/photography` and confirm the same caption under that photo
- Confirm another city caption is unchanged

## 9. Risks & Rollback

- Risks: the slightly longer caption wraps onto one more line
- Rollback: restore the previous Detroit skyline titles
