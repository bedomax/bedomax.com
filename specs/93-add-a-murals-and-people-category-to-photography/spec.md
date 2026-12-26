# Spec: Add a Murals and people category to photography

> Issue: #93 — https://github.com/bedomax/bedomax.com/issues/93
> Type: feature
> Branch: `feat/93-add-a-murals-and-people-category-to-photography`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Add a **Murales y personas** / **Murals and people** filter to the photography gallery and move the mural and people photographs into that category.

## 2. Problem / Goal

The gallery only filters Mountains and Cities. The owner asked for a Murals and people category. Several photos are murals, protests, family, or street gatherings, and they currently sit in Cities or Mountains.

## 3. Proposed Solution

- Add filter id `people` to `photoFilters`.
- Label it `Murales y personas` in Spanish and `Murals and people` in English.
- Set `category: "people"` on mural and people photos.
- Keep mountain landscapes in Mountains and city views in Cities.
- Update the photography page title and description so they mention the new category.

Photos moved to Murals and people:

- `philly-mural`
- `village-court`
- `bar-tutxo`
- `titicaca-family`
- `amazon-boat`
- `vive-tus-suenos`
- `market-mural`
- `siente-mural`
- `mural-scaffold`
- `october-protest`
- `tractor-protest`
- `courthouse-protest`
- `roots-mural`
- `ortegay-mural`
- `toucan-mural`
- `dancing-mural`
- `hug-mural`
- `street-circle`

## 4. Architecture Decisions

### AD-1: One shared category for murals and people

- **Context**: The owner asked for one category named murals and people.
- **Decision**: Use a single filter, `people`, with that label.
- **Alternatives considered**: Separate Murals and People filters.
- **Consequences / trade-offs**: One extra tab. The filter bar already wraps on small screens.

## 5. Scope

**In scope:**

- New gallery filter
- Recategorizing mural and people photos
- Spanish and English labels
- Photography page metadata

**Out of scope:**

- New photos
- Caption rewrites
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/photography.ts` | Add the filter and update photo categories and labels |
| 2 | `lib/messages.ts` | Add Spanish and English filter labels and photo labels |
| 3 | `app/photography/page.tsx` | Mention the new category in metadata |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Photography index title and description mention murals and people
- No new routes

## 8. Test Plan

- Open `/photography` and confirm the new filter
- Select it and confirm mural and people photos appear
- Confirm Mountains and Cities no longer show those photos
- Switch to English and confirm the filter label
- Check the filter on a mobile width

## 9. Risks & Rollback

- Risks: a photo may belong in another category if the owner prefers
- Rollback: remove the filter and restore the previous categories
