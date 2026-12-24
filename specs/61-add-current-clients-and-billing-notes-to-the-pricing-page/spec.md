# Spec: Add current clients and billing notes to the pricing page

> Issue: #61 — https://github.com/bedomax/bedomax.com/issues/61
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add a short trust note to `/services`: current work with LATAM, Avianca, and farmers in Latin America; AI technology advisory; a confidentiality agreement; and invoicing through Bedomax SpA.

## 2. Problem / Goal

The pricing page shows plans and prices, but it does not say who already works this way or how the engagement is formalized. Naming current clients and the contract and billing path reduces anxiety before contact.

## 3. Proposed Solution

Place a bilingual note between the intro and the plan cards. It states:

- This way of working is already used with several companies.
- Airline work currently includes LATAM and Avianca.
- Agricultural work currently includes farmers around Latin America.
- The work is technology advisory with AI.
- A confidentiality agreement is signed.
- Invoices go through Bedomax SpA, a Chilean company.

Keep the note short and in the current type styles. Do not add logos or invent other clients.

## 4. Architecture Decisions

### AD-1: Copy in messages, rendered on the services page

- **Context**: Services copy already lives in `lib/messages.ts`.
- **Decision**: Add a `trust` object with English and Spanish strings, and render it on `app/services/page.tsx`.
- **Alternatives considered**: Hardcode the paragraph in the page.
- **Consequences / trade-offs**: Both locales stay in one dictionary.

## 5. Scope

**In scope:**

- Trust and billing copy on `/services`
- English and Spanish

**Out of scope:**

- Client logos
- Changing plans or prices
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add trust copy in EN and ES |
| 2 | `app/services/page.tsx` | Render the note above the plan cards |

## 7. SEO & Performance Impact

- The page now names LATAM, Avianca, and Bedomax SpA in visible copy
- No URL change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the client names, AI advisory, confidentiality agreement, and Bedomax SpA billing note
- Confirm plan cards and CTAs still work

## 9. Risks & Rollback

- Risks: the note pushes the cards down on a phone
- Rollback: remove the trust block and its copy
