# Spec: Send pricing CTAs to WhatsApp

> Issue: #62 — https://github.com/bedomax/bedomax.com/issues/62
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Point every plan button on `/services` to WhatsApp, using the same number already published on Contact.

## 2. Problem / Goal

The pricing CTAs currently go to `/contact`. The owner wants those clicks to open WhatsApp so a conversation can start immediately.

## 3. Proposed Solution

Replace the `/contact` links with `https://wa.me/56956134306`, the number already used on the contact page. Open the link in a new tab. Prefill a short message that names the plan, in the current language, so the chat starts with context.

Keep the existing button labels.

## 4. Architecture Decisions

### AD-1: Reuse the contact WhatsApp number

- **Context**: Contact already links to `https://wa.me/56956134306`.
- **Decision**: Use that same URL on every pricing CTA.
- **Alternatives considered**: Keep sending people to the contact form.
- **Consequences / trade-offs**: Pricing leads go straight to WhatsApp. The contact page stays available from the nav.

### AD-2: Prefill the plan name

- **Context**: Four buttons open the same chat.
- **Decision**: Add a `whatsapp` message on each plan in both locales.
- **Alternatives considered**: Open WhatsApp with an empty message.
- **Consequences / trade-offs**: The first message says which plan the visitor chose.

## 5. Scope

**In scope:**

- Pricing CTA destination and prefilled WhatsApp text
- English and Spanish

**Out of scope:**

- Changing the contact page WhatsApp button
- Changing plan prices or labels
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add a WhatsApp message on each plan |
| 2 | `app/services/page.tsx` | Point CTAs to `wa.me/56956134306` |

## 7. SEO & Performance Impact

- External WhatsApp links, `rel="noopener noreferrer"`
- No URL change for `/services`

## 8. Test Plan

- `npx tsc --noEmit`
- Confirm each plan CTA href starts with `https://wa.me/56956134306`
- Confirm the prefilled text names the plan in ES and EN
- Confirm the contact page WhatsApp link is unchanged

## 9. Risks & Rollback

- Risks: a visitor without WhatsApp cannot use the CTA
- Rollback: point the CTAs back to `/contact`
