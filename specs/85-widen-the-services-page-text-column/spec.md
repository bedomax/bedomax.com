# Spec: Widen the services page text column

> Issue: #85 — https://github.com/bedomax/bedomax.com/issues/85
> Type: feature
> Branch: `feat/85-widen-the-services-page-text-column`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Widen the services page body copy so the intro, section text, notes, and FAQ use more of the available width. The title, pricing cards, and right navigation stay as they are.

## 2. Problem / Goal

The services page currently caps body text at `40rem`. On a wide desktop the title and mountain background extend further right, while the paragraph and lists stay in a narrow column. The owner asked to make that text wider.

A wider column should make the page feel less cramped and keep the advisory copy easier to scan before the pricing cards.

## 3. Proposed Solution

- Change every services body `max-w-[40rem]` to `max-w-[56rem]`.
- Keep the existing type sizes, spacing, and copy.
- Leave the heading, plan grid, and header layout unchanged.
- On mobile the column already fills the viewport, so the change is mainly desktop and large tablet.

## 4. Architecture Decisions

### AD-1: Widen the shared services text column

- **Context**: Intro, audience, process, why, notes, talks, support, and FAQ all share `max-w-[40rem]`.
- **Decision**: Raise that shared cap to `56rem` so the page stays consistent.
- **Alternatives considered**: Widen only the intro paragraph, or remove the max width entirely.
- **Consequences / trade-offs**: Lines get longer on large screens. `56rem` still leaves room for the right navigation and keeps the text from running under it.

## 5. Scope

**In scope:**

- Services page body text width
- Desktop and mobile check

**Out of scope:**

- Copy changes
- Pricing card layout
- Other pages
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/services/page.tsx` | Replace `max-w-[40rem]` with `max-w-[56rem]` on the body text blocks |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No metadata, URL, or structured-data changes
- Layout-only CSS change

## 8. Test Plan

- Open `/services` at desktop and mobile widths
- Confirm the intro and section text are wider than before
- Confirm the title, cards, and right nav still fit
- Confirm FAQ still opens and closes
- Confirm Spanish and English both use the wider column

## 9. Risks & Rollback

- Risks: very long lines on ultra-wide screens if the cap is removed entirely
- Rollback: restore `max-w-[40rem]`
