# Spec: Straighten the blog timeline alignment

> Issue: #50 — https://github.com/bedomax/bedomax.com/issues/50
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Fix the blog timeline so the line and markers share one center, the year rule no longer fights the rail, and the line ends at the last note.

## 2. Problem / Goal

The markers are placed with negative offsets. Measured at 1920px, the line center is 53.5px while the year and post markers center at 52px. The month marker is a different size. The line also runs past the last post to the bottom of the card. The result looks crooked.

## 3. Proposed Solution

Rebuild each timeline row as a two-column grid: a 7px marker column and the text column. Draw the line down the center of that marker column. Use the same marker size for year, month, and post. Remove the extra yellow rule under the year. Stop the line at the last post marker.

## 4. Architecture Decisions

### AD-1: Grid alignment instead of negative offsets

- **Context**: Absolute markers with `-left-6` and a separately placed line drift apart.
- **Decision**: Put the marker and the line in the same fixed column.
- **Alternatives considered**: Nudge the current offsets by a pixel.
- **Consequences / trade-offs**: The timeline markup changes, the post content stays the same.

## 5. Scope

**In scope:**

- Timeline alignment and ending
- Phone and desktop
- English and Spanish

**Out of scope:**

- New posts
- URL changes
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/blog-content.tsx` | Replace offset markers with a centered timeline grid |

## 7. SEO & Performance Impact

- None. Post URLs stay `/blog/[slug]`.

## 8. Test Plan

- `npx tsc --noEmit`
- `/blog` at 375 and desktop, ES and EN: markers centered on the line, line ends at the last note
- Post link still opens `/blog/i-like-to-write`

## 9. Risks & Rollback

- Risks: marker vertical alignment with the year label
- Rollback: revert the timeline markup
