# Spec: Use the home footer on every page from the layout

> Issue: #115 — https://github.com/bedomax/bedomax.com/issues/115
> Type: feature
> Branch: `feat/115-use-the-home-footer-on-every-page-from-the-layout`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Render the home footer once in the root layout so every page ends with the same darker social bar: rotating selfie, all social links, and the footer emoji.

## 2. Problem / Goal

The owner asked to repeat the home footer on every page and put it in the layout.

Today the home page uses `Footer variant="home"`. About, photo detail pages, and 404 use a lighter default footer. Blog, projects, photography, contact, and services use custom closing bars, and some of those bars show only a subset of the social links.

A shared home footer keeps the same close on every page and avoids missing or duplicated social links.

## 3. Proposed Solution

- Render the home footer once in `app/layout.tsx`.
- Make `Footer` always use the current home treatment.
- Remove page-level `Footer` usages and the custom closing social bars.
- Keep page content that is not a footer, such as the photography Instagram close and the projects contact CTA.
- Make the layout a column so the footer stays at the bottom of short pages.
- Change page roots from `min-h-screen` to `flex-1` where the layout now owns the full-height column. Keep the home hero `min-h-screen`.

## 4. Architecture Decisions

### AD-1: Put one home footer in the root layout

- **Context**: The owner asked for the home footer on every page, in the layout.
- **Decision**: Render `<Footer />` in `app/layout.tsx` after the page children.
- **Alternatives considered**: Copy the home footer into each page, or keep the current mix of footers.
- **Consequences / trade-offs**: Every route, including 404, gets the same footer from one place.

### AD-2: Remove the other closing bars

- **Context**: Several pages already end with a lighter social row or `@bedomax`.
- **Decision**: Remove those bars so the home footer is the only page close.
- **Alternatives considered**: Keep the old bars above the new footer.
- **Consequences / trade-offs**: Pages no longer show two social rows. The home footer includes Instagram, X, Facebook, LinkedIn, GitHub, and Spotify.

### AD-3: Keep the footer at the bottom of short pages

- **Context**: Photo pages and 404 currently use a full-height column with the footer inside the page.
- **Decision**: Make the layout `min-h-screen flex-col`, let children grow with `flex-1`, and stop page roots from forcing a second full viewport.
- **Alternatives considered**: Leave page `min-h-screen` and let the footer sit below the fold.
- **Consequences / trade-offs**: Short pages keep the footer on screen without an extra empty viewport.

## 5. Scope

**In scope:**

- Home footer in the root layout
- Removing duplicate page footers and closing social bars
- Keeping the footer at the bottom of short pages

**Out of scope:**

- Changing header, hero, or page copy
- Changing the home footer design
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/footer.tsx` | Always render the home footer treatment |
| 2 | `app/layout.tsx` | Add the footer and a full-height column |
| 3 | `app/page.tsx`, `app/about/page.tsx`, `app/photography/[slug]/page.tsx`, `app/not-found.tsx` | Remove page-level footers |
| 4 | Blog, projects, photography, contact, services | Remove custom closing social bars |
| 5 | Page roots | Use `flex-1` so the layout footer stays at the bottom |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Social links remain crawlable on every page
- No URL changes
- One shared footer instead of per-page copies

## 8. Test Plan

- Open `/` and confirm the home footer is unchanged and appears once
- Open `/about`, `/services`, `/projects`, `/photography`, `/photography/detroit-skyline`, `/blog`, `/blog/are-saas-going-to-die`, `/contact`, and a missing URL
- Confirm each page shows the home footer once, with selfie, all social links, and the emoji
- Check desktop and 390px
- Confirm a short page such as 404 keeps the footer at the bottom

## 9. Risks & Rollback

- Risks: a page that still has its old closing bar would show two footers; a page root left at `min-h-screen` would push the footer below the fold
- Rollback: restore the previous per-page footers and remove the layout footer
