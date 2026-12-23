# Spec: Polish awkward photography gallery captions

> Issue: #37 — https://github.com/bedomax/bedomax.com/issues/37
> Type: fix
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Clean up photography gallery captions that read awkwardly on `/photography`. Keep Bedo's stories, dates, slugs, and SEO titles.

## 2. Problem / Goal

A review of the gallery found grammar errors, run-on captions, and a few phrases that look unfinished or mixed-language.

## 3. Proposed Solution

Update localized titles in `lib/messages.ts` and matching English fallback titles in `lib/photography.ts`.

Spanish fixes:

- `rock-spire`: replace "trip" with "viaje" and add periods
- `ridge-camp`: "lo más lejos posible" and add periods
- `above-clouds`: add the missing comma after Chimborazo
- `volcano-town`: "volé el dron y vi el volcán de Agua" with periods
- `detroit-skyline`: split the run-on into sentences
- `montevideo-salvo`: drop the repeated "amigo" and use "es muy buena"
- `bamberg-rathaus`: "con ese ticket" instead of "con esto"
- `la-paz`: "recuerdos" instead of "memorias"
- Add missing final periods on remaining story captions

English fixes:

- `detroit-skyline`: "now I cannot go back"
- `volcano-dawn`: "Antisana says good morning"
- `cumbaya-castle`: "Light up the castle"
- `montevideo-salvo`: drop the repeated "friend"
- Add missing final periods on remaining story captions

## 4. Architecture Decisions

### AD-1: Polish wording without changing the stories

- **Context**: Bedo asked for the photography texts not to look weird.
- **Decision**: Fix grammar, punctuation, and the few awkward phrases. Keep names, places, and the original stories.
- **Alternatives considered**: Leave the spoken phrasing untouched. Several captions currently have visible grammar errors.
- **Consequences / trade-offs**: Captions stay personal, and the gallery reads more evenly.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES photo titles
- `lib/photography.ts` English fallback titles

**Out of scope:**

- Dates, slugs, SEO titles, alt text, or image files
- Page headings and filter labels
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Polish EN and ES photo titles |
| 2 | `lib/photography.ts` | Match English fallback titles |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page descriptions follow the polished captions. Short SEO titles stay the same.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: `/photography` in English and Spanish, checking the polished captions in the gallery.

## 9. Risks & Rollback

- Risks: a polish could drift from Bedo's intended voice.
- Rollback: restore the previous caption strings.
