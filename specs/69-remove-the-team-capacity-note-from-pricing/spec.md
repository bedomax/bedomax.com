# Spec: Remove the team capacity note from pricing

> Issue: #69 — https://github.com/bedomax/bedomax.com/issues/69
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Remove the pricing page note that says Bedo has a team for more sophisticated projects and experience assembling teams.

## 2. Problem / Goal

The owner asked to take that sentence off `/services`.

## 3. Proposed Solution

Stop rendering `copy.trust.team` and remove the unused `trust.team` copy in English and Spanish.

Spanish text being removed: "Cuento con un equipo en caso de proyectos más sofisticados. Tengo experiencia armando equipos."

English text being removed: "I have a team for more sophisticated projects. I have experience assembling teams."

## 4. Architecture Decisions

### AD-1: Drop the team field instead of leaving empty copy

- **Context**: The sentence is only used on the pricing trust block.
- **Decision**: Remove the paragraph and the `trust.team` strings.
- **Alternatives considered**: Keep the strings unused.
- **Consequences / trade-offs**: The trust block ends after the terms paragraph.

## 5. Scope

**In scope:**

- Remove the team capacity note from `/services` in English and Spanish

**Out of scope:**

- Other trust copy, prices, or discount notes
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/services/page.tsx` | Remove the team paragraph |
| 2 | `lib/messages.ts` | Remove `services.trust.team` in EN and ES |

## 7. SEO & Performance Impact

- No URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the team sentence is gone and the remaining trust copy is intact

## 9. Risks & Rollback

- Risks: leftover unused copy or a missing paragraph gap
- Rollback: restore the team paragraph and strings
