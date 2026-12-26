# Spec: Apply GEO structured data, Spanish metadata, llms.txt, and heading spacing

> Issue: #80 — https://github.com/bedomax/bedomax.com/issues/80
> Type: feature
> Branch: `feat/80-apply-geo-structured-data-spanish-metadata-llmstxt-and-heading-spacing`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Make bedomax.com easier for generative engines to understand: Spanish structured data, a services FAQ, Spanish about/blog metadata, a public `llms.txt`, and heading text that stays readable without CSS.

## 2. Problem / Goal

The site now speaks in Spanish by default, but the global JSON-LD, about/blog metadata, and Open Graph locale are still in English. `/services` has no Service or FAQ schema. There is no `llms.txt`. Block heading spans concatenate without spaces when text is extracted.

This work should help answer engines cite Bedo, the advisory offer, prices, and location accurately, without changing the visual design or the direct tone.

## 3. Proposed Solution

- Replace the global `Person` and `WebSite` JSON-LD with the requested Spanish fields.
- Add `Service` / offer catalog JSON-LD and `FAQPage` JSON-LD on `/services`, plus a short visible FAQ covering the five requested questions.
- Change the title suffix from `Bedo - Software Engineer` to `Bedo`.
- Set `/about` and `/blog` titles, descriptions, Open Graph, and Twitter tags to the requested Spanish copy, with English equivalents when the locale cookie is `en`.
- Set Blog JSON-LD `inLanguage` to `es` and use Spanish post titles and excerpts.
- Add `public/llms.txt` and serve it as `text/plain; charset=utf-8`.
- Insert a literal space between block heading spans.

## 4. Architecture Decisions

### AD-1: Keep structured data in Spanish

- **Context**: The default locale is Spanish, and the GEO request specifies Spanish schema text.
- **Decision**: Emit the global Person/WebSite schema, services schema, and blog index schema in Spanish.
- **Alternatives considered**: Switch schema language with the locale cookie.
- **Consequences / trade-offs**: Crawlers see one stable Spanish description of the site.

### AD-2: Visible FAQ follows the visitor locale

- **Context**: The site remains bilingual.
- **Decision**: Store FAQ copy in `lib/messages.ts` for Spanish and English. The FAQ JSON-LD uses the same questions and answers shown on the page.
- **Alternatives considered**: Show Spanish FAQ even when the visitor chose English.
- **Consequences / trade-offs**: English visitors still get a matching FAQ.

### AD-3: Serve llms.txt from `public/` with an explicit content type

- **Context**: The file must be available at `/llms.txt` with `text/plain; charset=utf-8`.
- **Decision**: Put the file in `public/llms.txt` and add a Next.js header for that path.
- **Alternatives considered**: A route handler.
- **Consequences / trade-offs**: The file stays static and easy to edit.

## 5. Scope

**In scope:**

- Global JSON-LD
- Services schema and FAQ
- About/blog metadata and Blog JSON-LD
- Title suffix and Open Graph locale
- `llms.txt`
- Heading span spacing

**Out of scope:**

- Visual redesign
- Changing prices or plan CTAs
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/site.ts`, `app/layout.tsx`, `lib/seo.ts` | Spanish site name, JSON-LD, OG locale |
| 2 | `app/services/page.tsx`, `lib/messages.ts` | Service schema, FAQ schema, visible FAQ |
| 3 | `app/about/page.tsx`, `app/blog/page.tsx` | Spanish metadata and Blog JSON-LD |
| 4 | `public/llms.txt`, `next.config.mjs` | Public llms.txt and content type |
| 5 | Heading components | Spaces between block spans |

## 7. SEO & Performance Impact

- JSON-LD: Person, WebSite, Service/OfferCatalog, FAQPage, Blog
- Metadata: Spanish about/blog titles and descriptions; OG locale `es_LA`
- New public file: `/llms.txt`
- No client JS added beyond existing pages

## 8. Test Plan

- `npx tsc --noEmit`
- `npm run build`
- Parse JSON-LD from `/`, `/services`, and `/blog`
- Request `/llms.txt` and confirm 200 and `text/plain`
- Open `/`, `/services`, `/about`, and `/blog` and confirm headings, FAQ, and unchanged layout

## 9. Risks & Rollback

- Risks: title suffix change affects every templated page title; FAQ adds a short block at the end of services
- Rollback: restore the previous metadata, schema, and heading markup
