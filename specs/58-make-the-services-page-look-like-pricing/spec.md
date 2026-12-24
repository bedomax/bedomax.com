# Spec: Make the services page look like pricing

> Issue: #58 — https://github.com/bedomax/bedomax.com/issues/58
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Restyle `/services` so it reads as a pricing page: four plan cards, a large price on each card, the billing period, a short list of what is included, and a contact CTA.

## 2. Problem / Goal

The current page lists the four offers as stacked articles. Visitors cannot scan prices the way they do on a pricing page, which weakens client capture.

**Research inputs:**

- Competitive analysis: [research/competitive-analysis.md](research/competitive-analysis.md)

## 3. Proposed Solution

Keep the same four plans, prices, and `/contact` CTAs. Change the layout and copy structure:

- Page eyebrow and title become Pricing / Precios.
- Plans sit in a card grid: one column on a phone, two from tablet, four on a wide desktop.
- Each card shows plan name, large price, period, hours or duration, a one-line summary, bullets, and a CTA.
- The free 30-minute advisory is marked as the place to start.
- Custom work still has no invented price.

Primary conversion: contact clicks from a plan card.

## 4. Architecture Decisions

### AD-1: Card grid, not a comparison table

- **Context**: Reference pricing pages put plans in equal cards. A comparison table needs shared rows the four offers do not have.
- **Decision**: Use a responsive card grid with the same fields on every card.
- **Alternatives considered**: Keep the stacked list; add a feature matrix.
- **Consequences / trade-offs**: Cards need short bullets. Long paragraphs move out of the card body.

### AD-2: Split price and period

- **Context**: `$900 / month` as one string is harder to scan than a large `$900` with `/ month` under it.
- **Decision**: Store `price` and `period` separately in both locales.
- **Alternatives considered**: Keep a single price string.
- **Consequences / trade-offs**: Copy in `lib/messages.ts` gains `period`, `summary`, `features`, and an optional `badge`.

## 5. Scope

**In scope:**

- Pricing layout on `/services`
- English and Spanish card copy
- Metadata title aligned with Pricing

**Out of scope:**

- Payments, checkout, or a booking calendar
- Changing plan prices
- Navigation labels
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Pricing title, price, period, bullets, badge |
| 2 | `app/services/page.tsx` | Card grid layout and metadata |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: title and description mention pricing
- Core Web Vitals considerations: static page, no new images
- URL / redirect changes: `/services` stays

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/services` in ES and EN at phone, tablet, and desktop; four cards, prices, bullets, CTAs to `/contact`
- Conversion tracking verification: CTA still goes to `/contact`

## 9. Risks & Rollback

- Risks: four cards feel tight beside the desktop nav
- Rollback strategy: restore the stacked list in `app/services/page.tsx` and the previous copy
