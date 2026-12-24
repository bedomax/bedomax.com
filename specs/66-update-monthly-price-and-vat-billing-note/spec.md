# Spec: Update monthly price and VAT billing note

> Issue: #66 — https://github.com/bedomax/bedomax.com/issues/66
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Change the monthly plan to $999 and clarify that prices are in US dollars, exclude VAT, VAT applies only in Chile, and other work is billed with an export invoice.

## 2. Problem / Goal

The monthly price is still $900. The page says prices are in dollars, but it does not say that VAT is excluded, that VAT applies only in Chile, or that other clients receive an export invoice.

## 3. Proposed Solution

- Set the monthly plan price to `$999` in English and Spanish.
- Update the currency note.

Spanish: "Precios en dólares. No incluyen IVA. El IVA solo aplica en Chile; lo demás se factura con factura de exportación."

English: "Prices in US dollars. They do not include VAT. VAT applies only in Chile; otherwise the work is billed with an export invoice."

- Update the page metadata description from $900 to $999.

## 4. Architecture Decisions

### AD-1: Keep the billing note next to the currency line

- **Context**: The currency line already sits under the intro.
- **Decision**: Expand that line instead of adding a new section.
- **Alternatives considered**: Put the VAT note in the trust block.
- **Consequences / trade-offs**: Price, currency, and tax treatment stay together.

## 5. Scope

**In scope:**

- Monthly price `$999`
- Dollar, VAT, and export-invoice note
- Metadata description

**Out of scope:**

- Changing other plan prices
- Tax calculation or checkout
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Monthly price and currency note in EN and ES |
| 2 | `app/services/page.tsx` | Metadata description |

## 7. SEO & Performance Impact

- Meta description mentions `$999`
- No URL change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN
- Confirm `$999`, dollars, VAT excluded, VAT only in Chile, and export invoice

## 9. Risks & Rollback

- Risks: the longer currency note wraps on a phone
- Rollback: restore `$900` and the previous currency strings
