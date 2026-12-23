# Spec: Rename the blog heading to Las notas de la vida

> Issue: #52 — https://github.com/bedomax/bedomax.com/issues/52
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Change the blog index heading from “Las notas” to “Las notas de la vida”, and give English a matching heading.

## 2. Problem / Goal

The author selected the blog `h1` and asked for “Las notas del vida”. The heading should name these notes as notes on life.

## 3. Proposed Solution

Update `lib/messages.ts`:

- Spanish: `["Las notas de la vida"]`
- English: `["Life notes"]`

Keep the existing heading styles. If the longer Spanish line collides with the desktop nav, allow it to wrap.

## 4. Architecture Decisions

### AD-1: Correct the requested phrase

- **Context**: The request was “Las notas del vida”.
- **Decision**: Publish “Las notas de la vida”.
- **Alternatives considered**: Use the chat text exactly.
- **Consequences / trade-offs**: The heading stays readable in Spanish.

## 5. Scope

**In scope:**

- Blog index `h1` in ES and EN
- Desktop and phone check

**Out of scope:**

- SEO document title
- Post page
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update blog titles |

## 7. SEO & Performance Impact

- Visible heading only. Document title stays “Stories on Building and Tech”.

## 8. Test Plan

- `/blog` ES: heading reads “Las notas de la vida”
- `/blog` EN: heading reads “Life notes”
- Check 375 and desktop for wrap and nav overlap

## 9. Risks & Rollback

- Risks: long heading overlaps the right nav
- Rollback: restore the previous title strings
