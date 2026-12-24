# Spec: Clarify export invoice for other countries

> Issue: #68 — https://github.com/bedomax/bedomax.com/issues/68
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Rewrite the pricing billing note so it says VAT applies only in Chile, and that for other countries an export invoice is generated.

## 2. Problem / Goal

The current line says "lo demás se factura con factura de exportación." The owner asked to make the other-country case explicit: for other countries, an export invoice is generated.

## 3. Proposed Solution

Replace the currency note.

Spanish: "Precios en dólares. No incluyen IVA. El IVA solo aplica en Chile; para otros países se genera factura de exportación."

English: "Prices in US dollars. They do not include VAT. VAT applies only in Chile; for other countries an export invoice is generated."

Correct the typed "paises" to "países".

## 4. Architecture Decisions

### AD-1: Keep the note in the existing currency string

- **Context**: The billing note already lives in `services.currency`.
- **Decision**: Update that string in English and Spanish.
- **Alternatives considered**: Split VAT and export invoice into two lines.
- **Consequences / trade-offs**: The note stays in one place under the intro.

## 5. Scope

**In scope:**

- Currency and export-invoice copy in English and Spanish

**Out of scope:**

- Plan prices, discount copy, or invoice generation
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update `services.currency` in EN and ES |

## 7. SEO & Performance Impact

- No URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the other-country export invoice wording

## 9. Risks & Rollback

- Risks: the longer Spanish line wraps on a phone
- Rollback: restore the previous currency strings
