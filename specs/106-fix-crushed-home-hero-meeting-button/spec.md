# Spec: Fix crushed home hero meeting button

> Issue: #106 — https://github.com/bedomax/bedomax.com/issues/106
> Type: fix
> Branch: `fix/106-fix-crushed-home-hero-meeting-button`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Restore the home hero call-to-action row so the yellow meeting button stays one line and the blog and services links sit beside it on wider screens. The lead path on the homepage has to stay readable and tappable.

## 2. Problem / Goal

The owner reported that the home hero CTAs broke. The yellow `Agenda una reunión` button shrinks into a tall narrow box, the label wraps onto several lines, and `Ver servicios` is pushed to the far right.

Root cause: the tap-area change in `components/hero.tsx` made the secondary hero links `w-full` and depends on `sm:w-auto` to shrink them back in the row. When those links keep full width while the row is active, the meeting button shrinks to fit and the services link is pushed away. The button also has no `shrink-0` or `whitespace-nowrap`, so it can collapse.

This was reproduced by forcing the secondary links to full width in the desktop row: the button became about 94×110 and `Ver servicios` moved to the right edge, matching the owner's screenshot.

After that fix, the owner reported that the stacked mobile CTAs still look uneven. The secondary links keep a 44px tap height with the label centered, so the visible gap from the button to `Leer el blog` is about 21px, while the visible gap between `Leer el blog` and `Ver servicios` is about 34px.

## 3. Proposed Solution

- Keep the existing hrefs and 44px minimum tap height.
- Keep full-width secondary links only on small screens, where the CTAs stack in a column.
- From the `sm` breakpoint up, keep the links at content width so they cannot stretch across the row.
- Stop the meeting button from shrinking or wrapping.
- On small screens, keep the 44px tap area but collapse the extra link padding in the layout so the visible gaps between the button, blog link, and services link are equal.
- Leave the title, copy, and background unchanged.

## 4. Architecture Decisions

### AD-1: Limit full-width tap rows to small screens

- **Context**: Full-width secondary links help tapping on a phone. In a horizontal row they crush the meeting button.
- **Decision**: Use `max-sm:w-full` on the blog and services links, and keep `sm:w-auto`. Add `shrink-0` to the row items and `whitespace-nowrap` to the meeting button.
- **Alternatives considered**: Remove the larger tap areas entirely, or restore the production hero classes with no tap-area changes.
- **Consequences / trade-offs**: Phone users keep the taller tap rows. Wider screens keep the previous one-line CTA row.

### AD-2: Equal visible spacing on stacked mobile CTAs

- **Context**: A 44px tap row with a centered label adds empty space above and below each secondary link. That makes the gap between the two text links larger than the gap under the meeting button.
- **Decision**: On small screens, keep `min-h-11` for tapping, pull the layout back with negative vertical margin, and use a 24px stack gap so the visible spaces match the 24px gap above the button.
- **Alternatives considered**: Drop the 44px tap height, or leave the uneven gaps.
- **Consequences / trade-offs**: The tap areas stay large. The stacked labels sit with even spacing.

## 5. Scope

**In scope:**

- Home hero CTA layout in `components/hero.tsx`

**Out of scope:**

- Changing hrefs
- Other pages
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/hero.tsx` | Keep the meeting button from shrinking, and apply full-width secondary links only below `sm` |
| 2 | `components/hero.tsx` | Even out the stacked mobile CTA spacing while keeping 44px tap areas |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes
- CSS-only layout fix

## 8. Test Plan

- Open `/` in Spanish and English
- Confirm the meeting button stays one line at 390px, 768px, 1024px, and 1440px
- Confirm `Leer el blog` / `Read the blog` and `Ver servicios` / `See services` sit beside the button from `sm` up
- Confirm the stacked mobile links remain at least 44px tall
- On a 390px home page, confirm the visible gaps under the meeting button and between the two text links are equal
- Tap the three hero CTAs

## 9. Risks & Rollback

- Risks: secondary links on a phone may be slightly narrower if full-width stacking is removed later
- Rollback: restore the previous hero CTA classes
