# Spec: Add a 40 percent nonprofit discount to pricing

> Issue: #67 — https://github.com/bedomax/bedomax.com/issues/67
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add a note on `/services` that NGOs and nonprofit projects receive a 40 percent discount.

## 2. Problem / Goal

The pricing page lists the standard prices, but it does not mention the nonprofit discount.

## 3. Proposed Solution

Add a discount line under the currency and VAT note, in English and Spanish.

Spanish: "Si tienes una ONG o un proyecto sin fines de lucro, se aplica un 40% de descuento."

English: "If you have an NGO or a nonprofit project, a 40% discount applies."

Correct the typed "prouecto" and "aplicar".

## 4. Architecture Decisions

### AD-1: Place the discount with the price notes

- **Context**: Currency and VAT already sit under the intro.
- **Decision**: Add `discount` copy and render it directly under the currency line.
- **Alternatives considered**: Put the discount in the trust block or on each card.
- **Consequences / trade-offs**: The discount is read with the prices, before the plan cards.

## 5. Scope

**In scope:**

- Nonprofit discount copy in English and Spanish

**Out of scope:**

- Calculating discounted prices on the cards
- Changing plan prices
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add `services.discount` in EN and ES |
| 2 | `app/services/page.tsx` | Render the discount line |

## 7. SEO & Performance Impact

- No URL change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the 40% NGO / nonprofit discount note

## 9. Risks & Rollback

- Risks: the extra line pushes the cards down on a phone
- Rollback: remove the discount line and its copy
