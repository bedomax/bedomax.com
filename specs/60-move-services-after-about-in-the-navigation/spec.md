# Spec: Move Services after About in the navigation

> Issue: #60 — https://github.com/bedomax/bedomax.com/issues/60
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Move Services so it sits directly after About Me in the site navigation.

## 2. Problem / Goal

Services is currently after Blog, near Contact. Putting it after About makes the offer easier to find after the profile, which supports client capture.

## 3. Proposed Solution

Change the header nav order to:

1. Home
2. About Me
3. Services
4. Projects
5. Photography
6. Blog
7. Contact

Apply the same order on desktop and in the mobile menu. Update the sitemap route list to match.

## 4. Architecture Decisions

### AD-1: One nav list drives both menus

- **Context**: Desktop and mobile navigation both read `navHrefs` in `components/header.tsx`.
- **Decision**: Reorder that list once.
- **Alternatives considered**: Separate desktop and mobile orders.
- **Consequences / trade-offs**: Both menus stay in sync.

## 5. Scope

**In scope:**

- Header order on desktop and mobile
- Sitemap route order

**Out of scope:**

- Renaming Services
- Changing page content
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/header.tsx` | Move `services` after `about` |
| 2 | `app/sitemap.ts` | Move `/services` after `/about` |

## 7. SEO & Performance Impact

- No URL change
- Sitemap lists `/services` after `/about`

## 8. Test Plan

- `npx tsc --noEmit`
- Desktop nav: About, then Services, then Projects
- Mobile menu: same order
- `/sitemap.xml` lists `/services` after `/about`

## 9. Risks & Rollback

- Risks: the longer desktop stack shifts down
- Rollback: restore the previous `navHrefs` order
