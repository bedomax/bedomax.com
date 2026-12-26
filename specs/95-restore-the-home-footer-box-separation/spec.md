# Spec: Restore the home footer box separation

> Issue: #95 — https://github.com/bedomax/bedomax.com/issues/95
> Type: fix
> Branch: `fix/95-restore-the-home-footer-box-separation`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Make the home footer read as its own box again. The home footer currently uses the same blue as the page, so it blends into the section above it.

## 2. Problem / Goal

The owner reported that something happened to the home footer: the boxes no longer look different.

On `/`, the home footer uses `bg-brand-500` (`#1847bf`), the same background as the hero, advisory, and “En qué ando” sections. Computed styles on local and production home both show the footer and the now section as `rgb(24, 71, 191)`. There is no color change at the footer.

On `/about`, the default footer uses `bg-brand-700` (`#194094`), so the footer is a darker bar and the boxes stay distinct. The original homepage design and the CSS token also define `#194094` as the footer bar.

## 3. Proposed Solution

- Use `bg-brand-700` on the home footer, matching the default footer and the footer-bar token.
- Keep the home footer layout, avatar size, social links, and emoji.
- Leave the default footer on other pages unchanged.

## 4. Architecture Decisions

### AD-1: Restore the darker footer bar on home

- **Context**: Other pages already separate the footer with `brand-700`. Home is the only page where the footer uses the page background.
- **Decision**: Set the home footer background to `brand-700`.
- **Alternatives considered**: Keep `brand-500` and add only a faint top border, matching the home section edges.
- **Consequences / trade-offs**: The home footer becomes a distinct darker box, consistent with the rest of the site.

## 5. Scope

**In scope:**

- Home footer background color

**Out of scope:**

- Changing footer links, copy, or tap targets
- Restyling the default footer on other pages
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/footer.tsx` | Use `bg-brand-700` on the home footer |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes
- CSS-only visual change

## 8. Test Plan

- Open `/` and scroll to the footer
- Confirm the footer is a darker box than “En qué ando”
- Confirm social links, avatar, and emoji still show
- Check `/about` still uses the darker default footer
- Check desktop and a narrow mobile width

## 9. Risks & Rollback

- Risks: the darker bar changes the current home footer look
- Rollback: restore `bg-brand-500` on the home footer
