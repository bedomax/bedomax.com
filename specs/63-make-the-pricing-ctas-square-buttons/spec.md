# Spec: Make the pricing CTAs square buttons

> Issue: #63 — https://github.com/bedomax/bedomax.com/issues/63
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Turn the pricing WhatsApp CTAs into square-cornered yellow buttons, matching the WhatsApp button on Contact.

## 2. Problem / Goal

The plan CTAs are text links with a yellow underline. A boxed button is easier to see and tap, which helps the WhatsApp conversion.

## 3. Proposed Solution

Replace the underline link with a full-width button on each card:

- Square corners
- Yellow fill (`brand-accent`)
- Navy label
- Minimum height 44px
- Same WhatsApp href, label, and new-tab behavior

## 4. Architecture Decisions

### AD-1: Reuse the contact button style

- **Context**: Contact already uses a yellow, sharp-cornered WhatsApp button.
- **Decision**: Use that fill, type, and corner treatment, stretched to the card width.
- **Alternatives considered**: Keep the underline link; use an outline button.
- **Consequences / trade-offs**: Pricing CTAs become the strongest action on the card.

## 5. Scope

**In scope:**

- Visual style of the four pricing CTAs

**Out of scope:**

- Changing WhatsApp destination or labels
- Changing contact page buttons
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/services/page.tsx` | Style each plan CTA as a square yellow button |

## 7. SEO & Performance Impact

- No URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` on phone and desktop
- Confirm each CTA is a square yellow button and still opens WhatsApp

## 9. Risks & Rollback

- Risks: long labels wrap inside the narrow desktop cards
- Rollback: restore the underline link style
