# Spec: Keep the contact form text clear of the menu

> Issue: #96 — https://github.com/bedomax/bedomax.com/issues/96
> Type: fix
> Branch: `fix/96-keep-the-contact-form-text-clear-of-the-menu`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Keep the contact page form text and fields clear of the right navigation. The “Send me a note” intro currently runs into the menu on desktop.

## 2. Problem / Goal

The owner reported that the contact text collides with the menu.

On `/contact`, the main column uses `lg:pr-[150px]`. The overlay header sits on the right with `lg:pr-[61px]`. The longest item, PHOTOGRAPHY, is about 127px wide, so the menu starts about 188px from the right edge. At 1100px English, the intro ink ends at x=944 while PHOTOGRAPHY starts at x=912. At 1024px, “I'm glad to” overlaps CONTACT ME.

The form fields share that same right edge, so they also sit too close to CONTACT ME and the language switch.

This is the contact path for new projects, so the note and the menu both need to stay readable and tappable.

## 3. Proposed Solution

- Change the contact main right padding from `lg:pr-[150px]` to `lg:pr-[220px]`.
- Keep the two-column layout, copy, form, and header as they are.
- Leave mobile unchanged, because the vertical menu is hidden below `lg`.

## 4. Architecture Decisions

### AD-1: Reserve enough right padding for the longest nav item

- **Context**: PHOTOGRAPHY plus the header padding needs about 188px. 150px is not enough, and 200px leaves only about 12px.
- **Decision**: Use `220px` right padding on the contact main column.
- **Alternatives considered**: Cap only the intro text, or stack the contact columns earlier.
- **Consequences / trade-offs**: The form column becomes a bit narrower on desktop, and the text wraps before the menu.

## 5. Scope

**In scope:**

- Contact page desktop clearance from the right menu

**Out of scope:**

- Changing contact copy or form fields
- Restyling the header
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/contact/page.tsx` | Increase desktop right padding on the main column |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes
- CSS-only layout change

## 8. Test Plan

- Open `/contact` in English at 1024px, 1100px, and 1280px
- Confirm the note intro and form stay clear of PHOTOGRAPHY, CONTACT ME, and EN/ES
- Check Spanish at the same widths
- Check a mobile width still uses the hamburger menu
- Confirm the form can still be filled

## 9. Risks & Rollback

- Risks: the form column gets narrower on smaller desktop widths
- Rollback: restore `lg:pr-[150px]`
