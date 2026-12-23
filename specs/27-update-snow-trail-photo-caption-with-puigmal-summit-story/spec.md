# Spec: Update snow trail photo caption with Puigmal summit story

> Issue: #27 — https://github.com/bedomax/bedomax.com/issues/27
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `snow-trail` caption "Senda en la nieve, Cataluña" / "Snow trail in Catalonia" with Bedo's summit line on Puigmal, calling to Sunny at 2,909 meters.

## 2. Problem / Goal

The gallery caption is only a scene description. Bedo asked for the words from that climb so the photo reads like the other photography captions.

## 3. Proposed Solution

Keep the photo id, slug, date `2022-01-02`, SEO titles, alt text, and image files. Update localized titles in `lib/messages.ts` and the English fallback title in `lib/photography.ts`.

Spanish caption:

`Vamos, Sunny, estamos haciendo cumbre en el Puigmal, a 2909 msnm.`

English caption:

`Come on, Sunny, we're going for the summit of Puigmal, at 2,909 meters.`

Bedo's note used "haciendo cumbre el Puigmal". The caption uses "en el Puigmal".

## 4. Architecture Decisions

### AD-1: Replace the short title with the spoken line

- **Context**: Other recent photography captions are first-person stories or spoken lines. This photo is still a one-line scene title.
- **Decision**: Use Bedo's Puigmal line as the caption in both languages, and keep the short SEO title.
- **Alternatives considered**: Keep "Senda en la nieve, Cataluña" as the opening. The photo already shows the snow trail, and Bedo asked for the summit line.
- **Consequences / trade-offs**: The gallery caption names the peak and the elevation.

## 5. Scope

**In scope:**

- `lib/messages.ts` EN/ES captions
- `lib/photography.ts` English fallback title

**Out of scope:**

- Date, slug, SEO title, or alt-text changes
- Other photo captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES `snow-trail` titles |
| 2 | `lib/photography.ts` | Update fallback title |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: photo page description follows the new caption. The short SEO title stays "Snow trail in Catalonia" / "Senda en la nieve, Cataluña".
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- `npx tsc --noEmit`
- Browser: gallery caption, lightbox, and `/photography/snow-trail` in English and Spanish. Date remains 01/02/2022 in EN and 02/01/2022 in ES.

## 9. Risks & Rollback

- Risks: none beyond caption wording.
- Rollback: restore "Senda en la nieve, Cataluña" / "Snow trail in Catalonia".
