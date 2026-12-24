# Spec: Add a services and pricing page

> Issue: #57 — https://github.com/bedomax/bedomax.com/issues/57
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add a bilingual `/services` page with four ways to work with Bedo: a free 30-minute advisory, a one-hour session, a monthly product plan, and custom work by quote.

## 2. Problem / Goal

The site can capture a contact, but it does not show the offers or prices. A services page makes the next step clear and supports client capture.

**Research inputs:**

- Competitive analysis: [research/competitive-analysis.md](research/competitive-analysis.md)

## 3. Proposed Solution

Create `/services` in the current visual language: blue ground, white type, yellow rules.

Plans, in this order:

1. 30 minutes, free advisory.
2. 1 hour, $60 USD.
3. Monthly, 6 hours a week, $900 USD.
4. Custom, quote after a meeting.

Each plan has a short description and a link to `/contact`. Add Services to desktop and mobile navigation, and add `/services` to the sitemap.

Primary conversion: contact clicks from the services page.

## 4. Architecture Decisions

### AD-1: A dedicated `/services` route

- **Context**: Other pages already have their own routes.
- **Decision**: Add `app/services/page.tsx` and locale copy in `lib/messages.ts`.
- **Alternatives considered**: Put pricing only on Contact.
- **Consequences / trade-offs**: One more nav item.

### AD-2: Show the prices Bedo gave

- **Context**: The free call, $60 hour, and $900 month were specified. Custom work has no price.
- **Decision**: Publish those numbers in USD and leave custom work as a quote.
- **Alternatives considered**: Hide prices until contact.
- **Consequences / trade-offs**: Visitors can self-select before writing.

## 5. Scope

**In scope:**

- Services page in English and Spanish
- Navigation and sitemap
- Contact CTAs

**Out of scope:**

- Payments or booking calendar
- Changing Contact form fields
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Nav label and services copy |
| 2 | `app/services/page.tsx` | Services page |
| 3 | `components/header.tsx` | Add `/services` |
| 4 | `app/sitemap.ts` | Add `/services` |

## 7. SEO & Performance Impact

- Title, description, canonical, and Open Graph for `/services`
- Sitemap includes the new route
- Static page

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm nav link, four plans, prices, and contact CTAs
- Confirm `/sitemap.xml` lists `/services`

## 9. Risks & Rollback

- Risks: desktop nav becomes crowded
- Rollback: remove the route and nav item
