# Spec: Update Elqui Valley ridge camp photo caption

> Issue: #11 — https://github.com/bedomax/bedomax.com/issues/11
> Type: feature
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Replace the short `ridge-camp` photography caption with Bedo's story of walking as far as possible in the Elqui Valley with his friend Iñigo and camping in the mountains. The gallery, lightbox, and photo page stay bilingual.

## 2. Problem / Goal

The current caption is generic (`Camp on the ridge` / `Campamento en la cresta`). Bedo selected that caption on `/photography` and supplied the real story in Spanish. The site must show that story in Spanish and a matching English caption, because English is the default and Spanish is first-class.

## 3. Proposed Solution

Keep the photo id, slug, date, image files, and category. Update the localized titles in `lib/messages.ts` and the English fallback title/alt in `lib/photography.ts`.

Spanish title (Bedo's wording):

`Caminando en el Valle de Elqui, fuimos los más lejos posible con mi amigo Iñigo, hicimos camping en la cordillera`

English title:

`Walking in the Elqui Valley, we went as far as we could with my friend Iñigo, and camped in the mountains`

Update `alt` so it names the Elqui Valley camp while remaining a visual description.

## 4. Architecture Decisions

### AD-1: Keep the existing photo id and date

- **Context**: The caption currently includes `10/20/2018`. The URL is `/photography/ridge-camp`.
- **Decision**: Change only titles and alt text. Keep `id: "ridge-camp"` and `date: "2018-10-20"`.
- **Alternatives considered**: Rename the slug to mention Elqui. That would break existing URLs.
- **Consequences / trade-offs**: The URL stays stable. The visible caption carries the new story.

### AD-2: Store bilingual titles in messages

- **Context**: Gallery and lightbox captions come from `messages(locale).photography.photos`.
- **Decision**: Update both EN and ES entries. Keep `lib/photography.ts` title in English as the catalog fallback.
- **Alternatives considered**: Put Spanish only, leaving English as the old short caption.
- **Consequences / trade-offs**: Both locales stay complete.

## 5. Scope

**In scope:**

- EN/ES titles for `ridge-camp`
- English catalog title and alt text
- Gallery caption, lightbox caption, and photo-page metadata

**Out of scope:**

- Other photo captions
- Image files, layout, filters, or paging
- Changing the photo date or slug

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace EN and ES `ridge-camp` titles |
| 2 | `lib/photography.ts` | Replace English title and alt |

Data model changes / migrations (if any): none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: `/photography/ridge-camp` title, description, Open Graph, and Twitter tags pick up the new title and alt.
- Core Web Vitals considerations: none.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification: `/photography` in EN and ES; open the photo modal; open `/photography/ridge-camp`. Confirm the date remains and the new caption wraps cleanly.
- Conversion tracking verification: none.

## 9. Risks & Rollback

- Risks: the longer caption wraps to more lines in the two-column gallery.
- Rollback strategy: revert the title and alt strings.
