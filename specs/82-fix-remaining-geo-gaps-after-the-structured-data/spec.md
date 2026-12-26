# Spec: Fix remaining GEO gaps after the structured-data pass

> Issue: #82 — https://github.com/bedomax/bedomax.com/issues/82
> Type: fix
> Branch: `feat/82-fix-remaining-geo-gaps-after-the-structured-data`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Close the remaining GEO gaps found after the first structured-data pass so generative engines can cite Bedo, his services, projects, blog, and contact paths accurately in Spanish. The visual design and direct tone stay the same.

## 2. Problem / Goal

A GEO review and 10 user-query cases showed that local pages can already answer identity, pricing, NGO discount, billing, location, and booking. Other queries stay partial or contradictory:

- `/projects` and `/photography` still expose English titles and descriptions while the visible pages are Spanish.
- `/feed.xml` publishes English titles, excerpts, and `language`.
- `/llms.txt` is missing the usual summary quote, Markdown links, and pages such as `/contact` and `/projects`.
- Service offer schema sends every plan to Calendly, while the monthly and custom CTAs go to WhatsApp.
- Person, WebSite, Blog, BlogPosting, and Service entities are not linked with stable `@id` values.
- The home page has little citable identity text.
- Blog posts use `author: Bedo` in schema even though the publisher uses the full name.
- Blog index metadata stays Spanish when the visitor chooses English.
- Photo descriptions mix Spanish captions with English filler.
- Blog posts omit `og:locale`.

This work should raise the local GEO case score without inventing `/es` routes or changing prices and CTAs.

## 3. Proposed Solution

- Make `/projects` and `/photography` metadata follow the locale cookie, with Spanish as the default.
- Make blog index metadata bilingual and add `og:locale` to blog posts.
- Publish the RSS feed in Spanish by default, using Spanish titles and excerpts.
- Rewrite `public/llms.txt` to the usual format: H1, blockquote summary, Markdown links, and the main pages.
- Point monthly and custom offer URLs to the same WhatsApp links used by the visible CTAs.
- Add shared `@id` values for Person, Organization, WebSite, and Blog, and reuse them in related schema.
- Add a short visible identity paragraph on the home page in both languages.
- Use `Bedo Maximiliano Cáceres Bernal` in blog author schema while keeping the visible byline as Bedo.
- Write photo meta descriptions in the active locale.
- Keep the uncommitted full-name identity updates already present in the working tree.

## 4. Architecture Decisions

### AD-1: Keep locale in a cookie

- **Context**: The site already switches language with a cookie. The standing constraint is not to invent `/es` routes.
- **Decision**: Localize metadata, RSS default language, and photo descriptions from the cookie or from Spanish defaults. Do not add hreflang URL pairs.
- **Alternatives considered**: Add `/es` and `/en` routes with hreflang.
- **Consequences / trade-offs**: Crawlers keep seeing the Spanish default. English remains a visitor preference, not a separate URL.

### AD-2: Match schema URLs to visible CTAs

- **Context**: GEO answers should send people to the same channel the page uses.
- **Decision**: Free advisory and working session offers keep Calendly. Monthly and custom offers use the Spanish WhatsApp URLs already shown on the page.
- **Alternatives considered**: Keep every offer on Calendly, as in the first GEO request.
- **Consequences / trade-offs**: Schema and buttons agree. WhatsApp links include a prefilled Spanish message.

### AD-3: Link entities with stable `@id` values

- **Context**: Models currently see repeated Person objects with different names.
- **Decision**: Define `https://www.bedomax.com/#person`, `#organization`, `#website`, and `/blog#blog`, then reference those IDs from related schema.
- **Alternatives considered**: Repeat the full Person object on every page.
- **Consequences / trade-offs**: Identity stays consistent across home, services, and blog.

### AD-4: Add citable home facts without a redesign

- **Context**: The home page is thin for citation, but the layout should stay minimal.
- **Decision**: Add one short paragraph under “En qué ando” / “What I'm up to” with role, current projects, location, and billing entity.
- **Alternatives considered**: Hidden text or a new homepage section.
- **Consequences / trade-offs**: The home page gains extractable facts with one extra paragraph.

## 5. Scope

**In scope:**

- Spanish/English metadata for projects, photography, and the blog index
- Blog post `og:locale`
- Spanish RSS
- `llms.txt` format and page list
- Offer schema URLs
- JSON-LD `@id` linking
- Home identity paragraph
- Blog author schema name
- Photo meta descriptions
- Full legal name already started in the working tree

**Out of scope:**

- `/es` routes or hreflang pairs
- Visual redesign
- Changing prices or visible CTAs
- Markdown versions of every page
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/site.ts` | Add identity constants, `@id`s, and WhatsApp helper |
| 2 | `app/layout.tsx`, `lib/seo.ts` | Link Person/WebSite/Organization and Spanish keywords |
| 3 | `app/projects/page.tsx`, `app/photography/page.tsx`, `app/photography/[slug]/page.tsx` | Locale metadata and photo descriptions |
| 4 | `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/feed.xml/route.ts` | Bilingual blog metadata, author `@id`, Spanish RSS |
| 5 | `app/services/page.tsx` | Offer URLs and provider `@id` |
| 6 | `public/llms.txt`, `app/sitemap.ts` | Spec-style llms.txt and sitemap entry |
| 7 | `app/page.tsx`, `lib/messages.ts` | Home identity paragraph |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags: Spanish default titles and descriptions on projects, photography, and blog; bilingual when the cookie is `en`.
- Structured data: shared `@id`s; offer URLs match CTAs; blog author uses the full name.
- New/updated public files: `/llms.txt`, `/feed.xml`.
- No new client JavaScript. One extra home paragraph.

## 8. Test Plan

- `npx tsc --noEmit`
- `npm run build`
- Parse JSON-LD from `/`, `/services`, `/blog`, and a blog post
- Confirm monthly/custom offer URLs contain `wa.me`
- Request `/llms.txt` and `/feed.xml`
- Re-run the 10 GEO user cases against local HTML
- Open `/`, `/projects`, `/photography`, `/services`, and `/blog` and confirm the layout still reads cleanly

## 9. Risks & Rollback

- Risks: home paragraph changes the lower section slightly; WhatsApp schema URLs include query text; RSS language change affects feed readers
- Rollback: restore the previous metadata, schema, feed, llms.txt, and home copy
