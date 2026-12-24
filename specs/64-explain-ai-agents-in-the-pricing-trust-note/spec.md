# Spec: Explain AI agents in the pricing trust note

> Issue: #64 — https://github.com/bedomax/bedomax.com/issues/64
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Update the `/services` trust note so it explains that the work uses AI agents configured for the client's project, with supervision and product validation.

## 2. Problem / Goal

The current note says the work is technology advisory with AI. It does not say that an agent is set up for the project, or that Bedo supervises and validates the product.

## 3. Proposed Solution

Replace the first sentence of the terms note in English and Spanish. Keep the confidentiality agreement and Bedomax SpA billing sentences.

Spanish:

"Todo se basa en asesoría de tecnología con IA y uso de agentes. Se configura y personaliza un agente para trabajar en tu proyecto, con mi supervisión y validación de producto."

English:

"The work is technology advisory with AI and agents. An agent is configured and customized to work on your project, with my supervision and product validation."

Correct the typed "spervisión" to "supervisión".

## 4. Architecture Decisions

### AD-1: Keep the note in the existing terms string

- **Context**: The trust block already renders `copy.trust.terms`.
- **Decision**: Update that string in both locales. No layout change.
- **Alternatives considered**: Add a third paragraph.
- **Consequences / trade-offs**: The terms paragraph gets longer and still sits above the plan cards.

## 5. Scope

**In scope:**

- Trust note copy in English and Spanish

**Out of scope:**

- Changing plans, prices, or CTAs
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update `services.trust.terms` in EN and ES |

## 7. SEO & Performance Impact

- Visible copy now mentions AI agents
- No URL change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN
- Confirm the agent, supervision, and product-validation sentences, plus confidentiality and billing

## 9. Risks & Rollback

- Risks: the longer note pushes the cards down on a phone
- Rollback: restore the previous terms strings
