# Spec: Match the volunteer collage width to the About text

> Issue: #53 — https://github.com/bedomax/bedomax.com/issues/53
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Make the About volunteer collage the same width as the chapter text above it.

## 2. Problem / Goal

The chapter text column is `max-w-[720px]`. The collage is `max-w-[560px]` and `ml-auto`, so at 1280px the text runs from 420 to 1140 while the collage runs from 580 to 1140. The collage looks inset and narrower than the paragraph.

## 3. Proposed Solution

1. Let the collage fill the text column: remove `max-w-[560px]` and `ml-auto`.
2. Scale the desktop row height with the wider grid so the photos keep a similar crop.
3. Update image `sizes` for the larger cells.

## 4. Architecture Decisions

### AD-1: Collage follows the text column

- **Context**: The collage already sits inside the `max-w-[720px]` text column.
- **Decision**: Use `w-full` with no extra max width.
- **Alternatives considered**: Widen the text to match a larger collage.
- **Consequences / trade-offs**: The collage grows with the existing text measure.

## 5. Scope

**In scope:**

- About volunteer collage width
- Desktop and phone checks
- English and Spanish

**Out of scope:**

- Changing photos or captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/volunteer-photos.tsx` | Full column width, scaled rows, updated sizes |

## 7. SEO & Performance Impact

- Slightly larger image requests on desktop because the collage is wider.

## 8. Test Plan

- `/about` at 1280: collage left and right edges match the Cheveramas paragraph
- `/about` at 375: collage still fits the text width
- Open one photo to confirm the lightbox still works

## 9. Risks & Rollback

- Risks: taller collage on desktop
- Rollback: restore the 560px max width
