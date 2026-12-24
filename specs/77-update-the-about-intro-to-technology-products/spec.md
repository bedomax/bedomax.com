# Spec: Update the About intro to technology products

> Issue: #77 — https://github.com/bedomax/bedomax.com/issues/77
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Change the About intro so it says Bedo has spent more than 20 years building technology products, that everything has changed, and that he still solves real problems.

## 2. Problem / Goal

The current About intro says he has been building technology and that the tools have changed. The owner asked for the new wording.

## 3. Proposed Solution

Keep the three-part intro so "20 años" and "20 years" stay highlighted.

Spanish: "Llevo más de 20 años construyendo productos de tecnología. Todo ha cambiado, pero sigo haciendo lo mismo: resolver problemas reales."

English: "I've spent more than 20 years building technology products. Everything has changed, but I still do the same thing: solve real problems."

Correct the typed "prodcutos" and "tecnologia". Update the About metadata description to match.

## 4. Architecture Decisions

### AD-1: Keep the highlighted years in the intro array

- **Context**: The About page renders `intro[1]` in a heavier display font.
- **Decision**: Change only `intro[2]` and keep the same array shape.
- **Alternatives considered**: Replace the intro with a single string.
- **Consequences / trade-offs**: The years stay visually emphasized.

## 5. Scope

**In scope:**

- About intro in English and Spanish
- About metadata description

**Out of scope:**

- Other About chapters
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update `about.intro` in EN and ES |
| 2 | `app/about/page.tsx` | Update the metadata description |

## 7. SEO & Performance Impact

- About meta description changes to mention technology products

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/about` in ES and EN on phone and desktop
- Confirm the new intro and that "20 años" / "20 years" stay highlighted

## 9. Risks & Rollback

- Risks: the longer Spanish line wraps differently
- Rollback: restore the previous intro strings
