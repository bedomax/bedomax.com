# Spec: Add a climbing category to photography

> Issue: #119 — https://github.com/bedomax/bedomax.com/issues/119
> Type: feature
> Branch: `feat/119-add-a-climbing-category-to-photography`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Add an **Escalada** / **Climbing** filter to the photography gallery and move the climbing photographs into that category.

## 2. Problem / Goal

The owner asked to add a climbing category. The 10 new climbing photographs currently sit in Mountains, mixed with landscapes. A dedicated filter lets visitors open the climbing work directly.

## 3. Proposed Solution

- Add filter id `climbing` to `photoFilters`, after Mountains.
- Label it `Escalada` in Spanish and `Climbing` in English.
- Set `category: "climbing"` and label `CLIMBING` / `ESCALADA` on the 10 climbing photos:
  - `cojitambo-crack`
  - `kayla-cojitambo`
  - `canteras-climb`
  - `canteras-anchors`
  - `kayla-multipitch`
  - `fontainebleau-boulder`
  - `ohio-climb`
  - `sperlonga-cave`
  - `torrecillas-climb`
  - `rinconada-rappel`
- Keep mountain landscapes, including climbing-area views such as El Meteorito and El Cojitambo, in Mountains.
- Update the photography page title and description so they mention climbing.

## 4. Architecture Decisions

### AD-1: One climbing filter for the climbing photographs

- **Context**: The gallery already filters by a single category per photo.
- **Decision**: Add `climbing` and assign the 10 climbing photographs to it.
- **Alternatives considered**: Leave the photos in Mountains, or also move landscape photos of climbing areas.
- **Consequences / trade-offs**: Mountains keeps the landscapes. The filter bar gains one tab and already wraps on small screens.

## 5. Scope

**In scope:**

- New gallery filter
- Recategorizing the 10 climbing photographs
- Spanish and English labels
- Photography page metadata

**Out of scope:**

- New photos
- Caption rewrites
- Moving older landscape photos of climbing areas
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/photography.ts` | Add the filter and update the 10 photo categories and labels |
| 2 | `lib/messages.ts` | Add Spanish and English filter labels and photo labels |
| 3 | `app/photography/page.tsx` | Mention climbing in metadata |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Photography index title and description mention climbing
- No new routes
- The existing photography API accepts the new filter through `isPhotoFilter`

## 8. Test Plan

- Open `/photography` and confirm the Escalada filter
- Select it and confirm the 10 climbing photos appear
- Confirm Mountains no longer shows those photos
- Switch to English and confirm the Climbing label
- Check the filter on desktop and a 390px phone width

## 9. Risks & Rollback

- Risks: the owner may later want older climbing-area landscapes in this filter too
- Rollback: remove the filter and restore the Mountains category on the 10 photos
