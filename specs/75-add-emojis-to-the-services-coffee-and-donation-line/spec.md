# Spec: Add emojis to the services coffee and donation line

> Issue: #75 — https://github.com/bedomax/bedomax.com/issues/75
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add emojis to the services page coffee and Cheveramas donation line.

## 2. Problem / Goal

The donation line is casual, but it still uses a text smiley `:)`. The owner asked for emojis on that line.

## 3. Proposed Solution

Keep the same sentence and links. Add a coffee emoji after café/coffee, a heart after donación/donate, a circus emoji after Cheveramas, and replace `:)` with 🙂.

Spanish: "O si deseas invitarme un café ☕ o una donación 💛 para mi proyecto social Cheveramas 🎪, dejo mi cuenta PayPal: paypal.me/bedomaxweb 🙂"

English: "Or if you want to buy me a coffee ☕ or donate 💛 to my social project Cheveramas 🎪, here is my PayPal: paypal.me/bedomaxweb 🙂"

## 4. Architecture Decisions

### AD-1: Keep the emojis inside the existing support string

- **Context**: The line already lives in `services.support` and is rendered with `LinkedText`.
- **Decision**: Add the emojis in the copy strings. Leave the Cheveramas and PayPal links unchanged.
- **Alternatives considered**: Put one emoji at the start of the line only.
- **Consequences / trade-offs**: The line stays one paragraph and matches the casual tone of the request.

## 5. Scope

**In scope:**

- Emojis on the coffee and donation line in English and Spanish

**Out of scope:**

- Emojis on other services copy
- Changing the PayPal or Instagram URLs
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add emojis to `services.support` in EN and ES |

## 7. SEO & Performance Impact

- No URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the emojis and that both links still work

## 9. Risks & Rollback

- Risks: the extra characters wrap the line on a phone
- Rollback: restore the previous support strings
