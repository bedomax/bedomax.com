# Spec: Add the mountain laptop illustration as the home advisory section background

> Issue: #83 — https://github.com/bedomax/bedomax.com/issues/83
> Type: feature
> Branch: `feat/83-add-mountain-laptop-bg-to-home-advisory-section`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Use the owner-provided blue mountain-and-laptop illustration as the background of the home advisory section. The heading, body, and CTAs stay readable, and the rest of the home page stays the same.

## 2. Problem / Goal

The advisory section is a flat blue block. The owner shared a matching illustration and asked to place it as that section’s background. The illustration has empty blue space on the left, which can sit behind the copy, and the drawing on the right.

This should make the advisory block more distinctive and support the lead path to `/services` and Calendly.

## 3. Proposed Solution

- Crop the torn-paper strip from the bottom of the source image.
- Save the result as `public/images/advisory-background.jpg`.
- Make the advisory `<section>` `relative` and `overflow-hidden`.
- Place the image with `next/image` `fill`, `object-cover`, and right alignment so the laptop and mountains stay visible.
- Add a left-to-right blue overlay so the heading and body keep contrast.
- Keep the existing copy, buttons, and spacing.

## 4. Architecture Decisions

### AD-1: Align the illustration to the right

- **Context**: The drawing sits on the right; the copy sits on the left.
- **Decision**: Use `object-cover object-right` and a left overlay.
- **Alternatives considered**: Center the image, or show it only on desktop.
- **Consequences / trade-offs**: The laptop remains visible on wide screens. On small screens the overlay keeps the text readable even if the drawing moves behind it.

### AD-2: Crop the torn bottom edge

- **Context**: The source file has a torn-paper strip that does not match the site.
- **Decision**: Crop that strip before adding the asset.
- **Alternatives considered**: Hide it with overflow only.
- **Consequences / trade-offs**: The background stays a clean blue field.

## 5. Scope

**In scope:**

- Home advisory section background
- Cropped image asset
- Desktop and mobile readability

**Out of scope:**

- Changing advisory copy or CTAs
- Backgrounds on other pages
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/images/advisory-background.jpg` | Add the cropped illustration |
| 2 | `app/page.tsx` | Render the image and overlay in the advisory section |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Decorative image with empty `alt`
- Lazy-loaded below the hero; no LCP change expected
- No metadata or URL changes

## 8. Test Plan

- Open `/` at desktop and mobile widths
- Confirm the illustration appears in the advisory section
- Confirm heading, body, and both CTAs remain readable and clickable
- Confirm the next “En qué ando” section is unchanged

## 9. Risks & Rollback

- Risks: the line art can reduce contrast on small screens if the overlay is too light
- Rollback: remove the image and restore the flat blue section
