# Spec: Keep the footer on every page

> Issue: #98 — https://github.com/bedomax/bedomax.com/issues/98
> Type: fix
> Branch: `fix/98-keep-the-footer-on-every-page`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Keep the site footer on every page. Photo detail pages and unknown URLs currently end without it.

## 2. Problem / Goal

The owner asked to check that the footer is on every page and does not get lost.

A pass over the live local site found:

- `/`, `/about`, `/services`, `/projects`, `/photography`, `/blog`, `/blog/i-like-to-write`, and `/contact` all show a footer or closing social bar on desktop and at 390px.
- `/photography/snow-light` has no footer. The page ends after the previous and next photo links.
- Unknown URLs render the default Next.js 404, with no header and no footer.

A missing footer on photo pages and 404s drops the social links and the way back into the site.

## 3. Proposed Solution

- Add the shared default `Footer` to `/photography/[slug]`.
- Keep the photo page as a column so the footer stays at the bottom when the photo is short.
- Add `app/not-found.tsx` with the site header, a short bilingual message, a link home, and the shared footer.
- Leave the existing page footers unchanged.

## 4. Architecture Decisions

### AD-1: Reuse the shared footer on pages that have none

- **Context**: Home and About already use `Footer`. Photo pages and 404 do not.
- **Decision**: Add that same default footer to photo detail pages and the not-found page.
- **Alternatives considered**: Copy the photography gallery closing bar onto photo pages.
- **Consequences / trade-offs**: Photo pages get the darker social footer used on About.

## 5. Scope

**In scope:**

- Footer on photo detail pages
- Footer and header on the 404 page

**Out of scope:**

- Restyling existing page footers
- Changing the services footer, which already shows `@bedomax`
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/photography/[slug]/page.tsx` | Add the shared footer and keep it at the bottom |
| 2 | `lib/messages.ts` | Add bilingual 404 copy |
| 3 | `app/not-found.tsx` | Add a site 404 with header and footer |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- 404 pages stay non-indexable through the default Next.js 404 status
- No URL changes

## 8. Test Plan

- Open `/photography/snow-light` and confirm the footer is visible on desktop and mobile
- Open a missing URL and confirm header, message, and footer
- Recheck `/`, `/about`, `/services`, `/projects`, `/photography`, `/blog`, a blog post, and `/contact`
- Confirm footer social links stay on screen at 390px

## 9. Risks & Rollback

- Risks: the photo page footer can sit close to the previous/next links
- Rollback: remove the photo footer and the custom 404 page
