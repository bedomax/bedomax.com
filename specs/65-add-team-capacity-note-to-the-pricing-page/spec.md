# Spec: Add team capacity note to the pricing page

> Issue: #65 — https://github.com/bedomax/bedomax.com/issues/65
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add a short note on `/services` that a team is available for more sophisticated projects, and that there is experience assembling teams.

## 2. Problem / Goal

The pricing page describes individual advisory and agent work. It does not say that larger projects can be staffed with a team.

## 3. Proposed Solution

Add a third paragraph in the trust block, in English and Spanish.

Spanish: "Cuento con un equipo en caso de proyectos más sofisticados. Tengo experiencia armando equipos."

English: "I have a team for more sophisticated projects. I have experience assembling teams."

## 4. Architecture Decisions

### AD-1: A third trust paragraph

- **Context**: The trust block already has client and terms paragraphs.
- **Decision**: Add `trust.team` and render it under the terms note.
- **Alternatives considered**: Append the sentences to the terms paragraph.
- **Consequences / trade-offs**: The team note stays easy to scan.

## 5. Scope

**In scope:**

- Team capacity copy in English and Spanish

**Out of scope:**

- Naming team members
- Changing plans, prices, or CTAs
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add `services.trust.team` in EN and ES |
| 2 | `app/services/page.tsx` | Render the team paragraph |

## 7. SEO & Performance Impact

- No URL change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm the team sentences appear above the plan cards

## 9. Risks & Rollback

- Risks: the extra paragraph pushes the cards down on a phone
- Rollback: remove the team paragraph and its copy
