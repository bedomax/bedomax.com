# Spec: Hide the home advisory background on phones

> Issue: #107 — https://github.com/bedomax/bedomax.com/issues/107
> Type: fix
> Branch: `fix/107-hide-the-home-advisory-background-on-phones`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Hide the mountain-and-laptop illustration behind the home advisory section on phones. The section stays a plain blue block so the title, copy, and CTAs remain easy to read. Larger screens keep the current background.

## 2. Problem / Goal

The home advisory section (`¿Construiste algo con IA? Revisémoslo juntos.`) uses `/images/advisory-background.jpg` plus a blue overlay. On a phone the illustration sits behind the paragraph and buttons, which makes the section look busy. The owner asked to remove that background on phones.

## 3. Proposed Solution

- Keep the advisory copy, CTAs, and section spacing unchanged.
- Hide the background image and its overlay below the `sm` breakpoint.
- Keep the illustration and overlay from `sm` up.
- Leave the hero background unchanged.

## 4. Architecture Decisions

### AD-1: Hide the advisory art only on small screens

- **Context**: The illustration works on wider layouts where it sits to the right of the text. On phones it sits behind the copy.
- **Decision**: Add `hidden sm:block` to the advisory background image and overlay.
- **Alternatives considered**: Remove the background on every screen, or hide it up to the `md` or `lg` breakpoint.
- **Consequences / trade-offs**: Phones get a plain blue advisory section. Tablets and desktop keep the current illustration.

## 5. Scope

**In scope:**

- Home advisory section background on phones

**Out of scope:**

- Changing the advisory copy or CTAs
- Changing the hero background
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/page.tsx` | Hide the advisory background image and overlay below `sm` |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes
- Phones skip painting the advisory illustration

## 8. Test Plan

- Open `/` at 390px in Spanish and English and confirm the advisory section has a plain blue background
- Confirm the title, body, and CTAs remain visible and tappable
- Open `/` at 768px and 1024px and confirm the illustration is still visible
- Confirm the hero background is unchanged

## 9. Risks & Rollback

- Risks: a large phone in landscape may still show the illustration if the viewport is 640px or wider
- Rollback: restore the previous advisory background classes
