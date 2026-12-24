# Spec: Add the mountain photo background to the pricing page

> Issue: #59 — https://github.com/bedomax/bedomax.com/issues/59
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Put the mountain photograph behind `/services`, using the same luminosity blend and blue fade as the other interior pages.

## 2. Problem / Goal

The pricing page is a flat blue field. The rest of the site uses a photograph washed in the brand blue. Matching that treatment makes Services feel like the same site and keeps the offer page visually consistent.

## 3. Proposed Solution

Save the supplied photo as `/images/services-hero-background.jpg`. Place it in a top band behind the pricing title, with `mix-blend-luminosity`, reduced opacity, and a gradient that fades to `#1847BF` before the plan cards. Crop toward the peaks so the mountains stay visible. Keep the cards on the solid blue ground so the prices stay readable.

Home and Contact backgrounds stay unchanged.

## 4. Architecture Decisions

### AD-1: Top band, not a full-page photo

- **Context**: About and Home wash a photo across the first screen. Projects fades the photo into blue before the project list. Pricing has dense cards.
- **Decision**: Use the Projects treatment: a top photo band that fades into the brand blue.
- **Alternatives considered**: Full-page luminosity photo behind the cards.
- **Consequences / trade-offs**: The photo is strongest behind the title. The cards stay on solid blue.

## 5. Scope

**In scope:**

- Mountain photo background on `/services`
- Same luminosity and blue fade as Projects

**Out of scope:**

- Changing Home or Contact backgrounds
- Changing plan copy or prices
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/images/services-hero-background.jpg` | Add the supplied photo |
| 2 | `app/services/page.tsx` | Top photo band with luminosity blend and blue fade |

## 7. SEO & Performance Impact

- Decorative image, empty alt, `priority` for the hero
- No URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` on phone and desktop
- Confirm the photo is visible behind the title, fades into blue, and the cards stay readable
- Confirm Home and Contact backgrounds are unchanged

## 9. Risks & Rollback

- Risks: the 1024px photo softens on wide screens; title contrast drops if the fade is too weak
- Rollback: remove the image band and restore the flat blue page
