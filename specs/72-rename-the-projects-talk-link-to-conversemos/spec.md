# Spec: Rename the projects talk link to Conversemos

> Issue: #72 — https://github.com/bedomax/bedomax.com/issues/72
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

On the projects page, change the Spanish contact link from "Hablemos" to "Conversemos".

## 2. Problem / Goal

The projects footer currently says "Hablemos". The owner asked for "Conversemos".

## 3. Proposed Solution

Update `projects.talk` in Spanish from "Hablemos" to "Conversemos". Keep the English "Let's talk". Widen the yellow underline if the longer word needs it.

## 4. Architecture Decisions

### AD-1: Change only the Spanish label

- **Context**: The screenshot and request are in Spanish.
- **Decision**: Replace "Hablemos" with "Conversemos". Leave English as "Let's talk".
- **Alternatives considered**: Also change the English label.
- **Consequences / trade-offs**: The Spanish CTA matches the requested wording.

## 5. Scope

**In scope:**

- Spanish projects talk label
- Underline width if needed

**Out of scope:**

- Contact page copy
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Change Spanish `projects.talk` to "Conversemos" |
| 2 | `components/projects-content.tsx` | Keep the link as wide as the label and match the underline to it |

## 7. SEO & Performance Impact

- No URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/projects` in Spanish on phone and desktop
- Confirm the link says "Conversemos" and still goes to `/contact`

## 9. Risks & Rollback

- Risks: the longer word overflows the underline
- Rollback: restore "Hablemos"
