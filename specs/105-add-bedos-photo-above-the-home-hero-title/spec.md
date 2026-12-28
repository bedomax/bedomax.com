# Spec: Add Bedo's photo above the home hero title

> Issue: #105 — https://github.com/bedomax/bedomax.com/issues/105
> Type: feature
> Branch: `feat/105-add-bedos-photo-above-the-home-hero-title`
> Author: Grok · Date: 2026-12-26
> Status: cancelled after owner review

## 1. Overview

Place Bedo's existing portrait above the home hero title so the owner can see how the photo looks on the homepage. After reviewing the result, including the rotating selfie treatment, the owner asked to remove the photo.

## 2. Problem / Goal

The home hero currently starts with the large title `Soy Bedo`. The owner asked to put his photo above that title and review the result. After seeing it, he asked to take the photo off.

## 3. Proposed Solution

- Trial a circular portrait above the hero `h1` in `components/hero.tsx`.
- Reuse `SelfieAvatar`, the same rotating portrait already used in the footer and About page.
- Keep a white circular border, matching the existing avatar treatment.
- Size it modestly: about 72px on small screens and 96px on large screens, so the title and CTAs stay visible.
- Leave the title, copy, CTAs, and background unchanged.
- After owner review, restore the original hero with no portrait above the title.

## 4. Architecture Decisions

### AD-1: Reuse the existing rotating selfie avatar

- **Context**: The footer and About page already rotate through Bedo's selfies with `SelfieAvatar`.
- **Decision**: Use that same component above the hero title for the review.
- **Alternatives considered**: Keep a single still portrait, or use the illustrated `about-avatar.png`.
- **Consequences / trade-offs**: The homepage photo changes the same way as the other avatars.

### AD-2: Remove the hero photo after owner review

- **Context**: The owner reviewed the photo above `Soy Bedo`, then asked to take it off.
- **Decision**: Restore `components/hero.tsx` so the hero starts with the title again.
- **Alternatives considered**: Keep a still portrait, or keep the rotating avatar.
- **Consequences / trade-offs**: The homepage returns to the previous title-first layout.

## 5. Scope

**In scope:**

- Home hero photo above `Soy Bedo` / `I'm Bedo` for visual review
- Removing that photo after the owner asked to take it off

**Out of scope:**

- Changing other pages
- Replacing the hero background
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/hero.tsx` | Add the rotating `SelfieAvatar` above the hero title for review |
| 2 | `components/hero.tsx` | Remove the portrait and restore the original hero |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- After rollback, the homepage has no extra hero image
- No URL changes

## 8. Test Plan

- Open `/` in Spanish and confirm the photo is gone and the title starts with `Soy Bedo`
- Switch to English and confirm the same title-first layout above `I'm Bedo`
- Check desktop and a 390px mobile viewport
- Confirm the CTAs remain visible and tappable

## 9. Risks & Rollback

- Risks: none beyond restoring the previous hero
- Rollback: the previous hero layout is the intended final state
