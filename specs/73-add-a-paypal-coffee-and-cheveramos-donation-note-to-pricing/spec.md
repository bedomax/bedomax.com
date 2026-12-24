# Spec: Add a PayPal coffee and Cheveramos donation note to pricing

> Issue: #73 — https://github.com/bedomax/bedomax.com/issues/73
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

On `/services`, add a note inviting a coffee or a donation for the social project Cheveramos, with a link to `https://paypal.me/bedomaxweb`.

## 2. Problem / Goal

The services page covers paid work and free talks, but it does not offer a way to buy a coffee or donate to Cheveramos.

## 3. Proposed Solution

After the talks block, add a support note in English and Spanish. Make `paypal.me/bedomaxweb` a link.

Spanish: "O si deseas invitarme un café o una donación para mi proyecto social Cheveramos, dejo mi cuenta PayPal: paypal.me/bedomaxweb :)"

English: "Or if you want to buy me a coffee or donate to my social project Cheveramos, here is my PayPal: paypal.me/bedomaxweb :)"

Keep the smiley from the request. Use PayPal as the brand name.

## 4. Architecture Decisions

### AD-1: Place the note after the talks block

- **Context**: The talks note already sits after the plan cards.
- **Decision**: Add the coffee and donation note below the talks CTA.
- **Alternatives considered**: Put it in the intro or next to the discount note.
- **Consequences / trade-offs**: Paid plans stay first, then community talks, then the optional donation.

### AD-2: Link only the PayPal URL

- **Context**: The owner gave `paypal.me/bedomaxweb`. No Cheveramos URL was provided.
- **Decision**: Link the PayPal address and leave Cheveramos as text.
- **Alternatives considered**: Search for and link a Cheveramos site.
- **Consequences / trade-offs**: The donation path is the one the owner named.

## 5. Scope

**In scope:**

- Coffee and Cheveramos donation copy in English and Spanish
- PayPal link

**Out of scope:**

- A Cheveramos project page
- Changing plan prices or talks copy
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add `services.support` in EN and ES |
| 2 | `app/services/page.tsx` | Render the note and PayPal link after the talks block |

## 7. SEO & Performance Impact

- External PayPal link only; no URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the note and that the PayPal link opens `https://paypal.me/bedomaxweb`

## 9. Risks & Rollback

- Risks: the extra note lengthens the page on a phone
- Rollback: remove the support note and copy
