# Spec: Make the home advisory background more visible

> Issue: #86 — https://github.com/bedomax/bedomax.com/issues/86
> Type: feature
> Branch: `feat/86-make-the-home-advisory-background-more-visible`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Lighten the blue overlay on the home advisory section so the mountain and laptop illustration shows more clearly. The heading, body, and CTAs stay readable.

## 2. Problem / Goal

The advisory background is in place, but the overlay washes out the line art. The owner asked for the drawing to show a bit more.

A clearer illustration makes the section more distinctive without changing the lead path to `/services` and Calendly.

## 3. Proposed Solution

- Keep the same cropped image, alignment, copy, and CTAs.
- Reduce the overlay opacity, especially toward the right where the drawing sits.
- Keep a stronger wash on the left so the text stays readable.
- On small screens, keep a stronger overlay than desktop, but lighter than the current mobile wash.

## 4. Architecture Decisions

### AD-1: Lighten the existing overlay instead of changing the image

- **Context**: The illustration is already cropped and aligned to the right. The fade comes from the overlay.
- **Decision**: Lower the overlay opacity values.
- **Alternatives considered**: Increase image contrast, or remove the overlay.
- **Consequences / trade-offs**: The drawing becomes clearer. If the overlay gets too light, text contrast can drop, so the left side stays darker than the right.

## 5. Scope

**In scope:**

- Home advisory overlay opacity
- Desktop and mobile readability

**Out of scope:**

- Changing the illustration file
- Changing advisory copy or CTAs
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/page.tsx` | Lighten the advisory overlay gradients and mobile wash |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No metadata or URL changes
- Same image asset

## 8. Test Plan

- Open `/` at desktop and mobile widths
- Confirm the mountains and laptop are more visible than before
- Confirm heading, body, and both CTAs remain readable
- Confirm both CTAs still work

## 9. Risks & Rollback

- Risks: a lighter overlay can reduce text contrast if the drawing sits behind the copy
- Rollback: restore the previous overlay values
