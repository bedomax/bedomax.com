# Spec: Center the home hero text on responsive

> Issue: #54 — https://github.com/bedomax/bedomax.com/issues/54
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

On responsive home, center the hero text vertically in the blue area above the footer.

## 2. Problem / Goal

The home hero uses top padding and leaves the copy under the header. On a phone this leaves a large empty field below the text. The author asked to center that text on the site.

## 3. Proposed Solution

In `components/hero.tsx`, use `justify-center` below `lg`. Keep the current top alignment and `lg:pt-[165px]` on desktop. Leave the home background unchanged.

## 4. Architecture Decisions

### AD-1: Center only below the desktop breakpoint

- **Context**: Desktop already has a designed hero position.
- **Decision**: Apply vertical centering with `max-lg:justify-center`.
- **Alternatives considered**: Center on every width.
- **Consequences / trade-offs**: Phone and tablet share the centered layout.

## 5. Scope

**In scope:**

- Home hero vertical position below `lg`
- English and Spanish
- Phone check, desktop check

**Out of scope:**

- Home background
- Other pages
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/hero.tsx` | Center the hero column below `lg` |

## 7. SEO & Performance Impact

- None.

## 8. Test Plan

- `/` at 375 ES and EN: hero text is vertically centered between header and footer
- `/` at desktop: hero stays in the current top position

## 9. Risks & Rollback

- Risks: text collides with the overlay header on a short phone
- Rollback: remove the centering class
