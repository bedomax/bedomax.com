# Spec: Add free community talks note to pricing

> Issue: #70 — https://github.com/bedomax/bedomax.com/issues/70
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add a note on `/services` that Bedo offers free talks to communities, schools, colleges, and institutes, with a WhatsApp contact path for people who want to talk about software development with AI.

## 2. Problem / Goal

The pricing page covers paid and advisory plans, but it does not mention free talks for communities and education groups.

## 3. Proposed Solution

After the plan cards, add a talks block in English and Spanish, plus a square WhatsApp CTA matching the plan buttons.

Spanish: "También ofrezco charlas gratuitas a comunidades, escuelas, colegios e institutos. Contáctame si te interesa hablar de desarrollo de software con IA."

English: "I also offer free talks to communities, schools, colleges, and institutes. Contact me if you want to talk about software development with AI."

WhatsApp messages:
- ES: "Hola Bedo, me interesa una charla gratuita sobre desarrollo de software con IA."
- EN: "Hi Bedo, I'm interested in a free talk about software development with AI."

Correct the typed "tambien", "contactame", and use "IA" in Spanish to match the rest of the page.

## 4. Architecture Decisions

### AD-1: Place the talks note after the plans

- **Context**: The page is a pricing page. The talks offer is separate from the paid plans.
- **Decision**: Render the note and CTA after the plan grid.
- **Alternatives considered**: Put the note in the intro or trust block.
- **Consequences / trade-offs**: Visitors see the plans first, then the community talks offer.

### AD-2: Send the talks CTA to WhatsApp

- **Context**: The other CTAs on this page already go to WhatsApp.
- **Decision**: Use the same `wa.me/56956134306` link with a prefilled talks message.
- **Alternatives considered**: Link to `/contact`.
- **Consequences / trade-offs**: Contact stays on the same channel as the plan CTAs.

## 5. Scope

**In scope:**

- Talks copy in English and Spanish
- WhatsApp CTA after the plan cards

**Out of scope:**

- A separate talks page
- Changing plan prices or other trust copy
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add `services.talks` in EN and ES |
| 2 | `app/services/page.tsx` | Render the talks note and WhatsApp CTA |

## 7. SEO & Performance Impact

- No URL change
- Metadata description can stay focused on the plans

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the talks note and that the CTA opens WhatsApp with the talks message

## 9. Risks & Rollback

- Risks: the extra block lengthens the page on a phone
- Rollback: remove the talks block and copy
