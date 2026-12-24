# Spec: Rename the blog post back link to Regresar

> Issue: #55 — https://github.com/bedomax/bedomax.com/issues/55
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Change the blog post back link from “Todo lo escrito” to “Regresar”, with a matching English label.

## 2. Problem / Goal

The author selected the post back link and said “Regresar” sounds better than “Todo lo escrito”.

## 3. Proposed Solution

Update `lib/messages.ts`:

- Spanish: `← Regresar`
- English: `← Back`

Keep the link pointing to `/blog` and the yellow underline.

## 4. Architecture Decisions

### AD-1: Keep the arrow

- **Context**: The current label includes a back arrow.
- **Decision**: Keep the arrow and replace only the words.
- **Alternatives considered**: Show “Regresar” with no arrow.
- **Consequences / trade-offs**: The control still reads as a back link.

## 5. Scope

**In scope:**

- Blog post back link copy in ES and EN

**Out of scope:**

- Changing the destination
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update `blog.back` |

## 7. SEO & Performance Impact

- None.

## 8. Test Plan

- `/blog/i-like-to-write` ES: link reads “← Regresar” and opens `/blog`
- EN: link reads “← Back”

## 9. Risks & Rollback

- Rollback: restore the previous strings
