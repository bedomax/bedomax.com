# Spec: Fix SEO indexing signals across the site

> Issue: #18 — https://github.com/bedomax/bedomax.com/issues/18
> Type: fix
> Branch: `feat/11-update-elqui-valley-ridge-camp-photo-caption` (stacked on the caption work already on this branch)
> Author: agent · Date: 2026-12-23

## 1. Overview

Apply the SEO review so public pages index cleanly on the live host. Canonical URLs, sitemap, robots, Open Graph images, titles, descriptions, photo-page headings, crawlable gallery links, volunteer image alts, and photo structured data all need to match what Google actually fetches.

## 2. Problem / Goal

**Root cause analysis (from the production and local review):**

1. Code defaults `NEXT_PUBLIC_SITE_URL` to `https://bedomax.com`. Production serves `https://www.bedomax.com`, and the apex host 308-redirects to www. Canonicals, sitemap, robots, JSON-LD, and OG URLs therefore point at a redirecting host.
2. Main pages declare page-level `openGraph` / `twitter` without `images`. Next.js then drops the layout `og:image`, so home, about, projects, photography, blog, and contact share without a preview image.
3. Several meta descriptions are too short for search snippets. Photo pages use long story captions as `<title>` and `photo.alt` as the description.
4. Direct photo pages have no `h1`. The caption lives in a `figcaption`.
5. `/photography` server-renders only the first 6 photo links. Later photos appear after a client fetch, so crawlers that do not execute that fetch miss most of the gallery.
6. Volunteer collage images on About use `alt=""`. The button `aria-label` helps accessibility, but image search and no-JS crawlers see empty alts.

**Lead-generation impact:** correct canonicals, share cards, and crawlable photography pages help the site get found and clicked, which is the top of the client-capture funnel.

## 3. Proposed Solution

- Add `lib/site.ts` with the live default host `https://www.bedomax.com` and reuse it from layout, sitemap, robots, feed, blog schema, and contact fallbacks.
- Add shared Open Graph / Twitter image helpers in `lib/seo.ts` and attach `/og-image.png` on every main page.
- Lengthen page titles and descriptions toward the 50–60 / 150–160 ranges, with a call to action where it fits.
- Add a short `seoTitle` to each photography caption in `lib/messages.ts`. Photo `<title>` and `h1` use that short title. Meta description uses the story caption, clipped to 160 characters.
- Render one `h1` on the photo page variant. Keep the story caption in the figcaption.
- Server-render every gallery photo link on `/photography`. Keep lazy-loaded gallery images. Filter locally from the full catalog. Keep `/api/photography` for compatibility.
- Set volunteer collage `alt` from the localized photo `alt`.
- Add `ImageObject` and `BreadcrumbList` JSON-LD on photo pages.

Locale stays cookie-based. Googlebot has no locale cookie, so it continues to index English. No `/es` routes and no hreflang URL variants.

## 4. Architecture Decisions

### AD-1: Default canonical host is www

- **Context**: Production already redirects apex to www. The code still emits apex URLs.
- **Decision**: Default `SITE_URL` to `https://www.bedomax.com`. `NEXT_PUBLIC_SITE_URL` still overrides it.
- **Alternatives considered**: Keep apex and rely on the redirect. That leaves a redirect hop in every canonical.
- **Consequences**: Local builds without the env var now emit www URLs. Vercel should keep `NEXT_PUBLIC_SITE_URL` aligned with the live host.

### AD-2: Server-render the full gallery

- **Context**: Paging kept the first HTML small, but hid most photo URLs from crawlers.
- **Decision**: Pass the full catalog from the server and render every photo figure. Images stay lazy except the first few.
- **Alternatives considered**: A hidden link list, or unique paginated URLs. Hidden lists are weaker; pagination would change the current gallery UX.
- **Consequences**: `/photography` HTML grows. With 33 photos and lazy images, this is acceptable.

### AD-3: Short SEO titles, long visible captions

- **Context**: Story captions are the right gallery copy and the wrong document titles.
- **Decision**: Add `seoTitle` beside each caption. Visible gallery and lightbox copy stay unchanged.
- **Consequences**: Titles stay unique and readable in search results.

## 5. Scope

**In scope:**

- Canonical host default
- Open Graph / Twitter images on main pages
- Titles and descriptions
- Photo `seoTitle`, `h1`, description, JSON-LD
- Crawlable full gallery HTML
- Volunteer image alts
- Shared site URL usage in sitemap, robots, feed, blog schema, manifest, contact fallbacks

**Out of scope:**

- `/es` routes or hreflang URL variants
- Vercel two-hop `http://bedomax.com` redirect, which is outside this repo
- Changing photo slugs or visible captions
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/site.ts` | Shared `SITE_URL` defaulting to www |
| 2 | `lib/seo.ts` | OG image helpers, clip helper, ImageObject schema |
| 3 | `app/layout.tsx`, sitemap, robots, feed, manifest, blog pages, contact API, `package.json`, README | Use `SITE_URL` |
| 4 | Main `page.tsx` files | Longer titles/descriptions, OG images |
| 5 | `lib/messages.ts` | `seoTitle` for every photo, EN and ES |
| 6 | `app/photography/page.tsx`, `components/photography-content.tsx` | Full gallery in initial HTML |
| 7 | `app/photography/[slug]/page.tsx`, `components/photo-lightbox.tsx` | Short title, description, h1, JSON-LD |
| 8 | `components/volunteer-photos.tsx` | Descriptive collage alts |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data: www canonicals, restored `og:image`, stronger titles/descriptions, photo `h1`, ImageObject + breadcrumbs.
- Core Web Vitals: gallery still lazy-loads images. Initial HTML is larger because every photo link is present.
- URL / redirect changes: emitted URLs move from apex to www. No new routes.

## 8. Test Plan

- `npx tsc --noEmit` passes.
- Curl local HTML: canonical/sitemap/robots use www (or the env override), main pages emit `og:image`, `/photography` contains a link for every photo id, photo pages have one `h1` and a short title, volunteer images have alts.
- Browser: gallery still opens photos, filters work, photo page EN/ES, About volunteer collage still opens.

## 9. Risks & Rollback

- Risks: longer gallery HTML; title changes in browser tabs and search snippets; www default if production env still points at apex.
- Rollback: revert the SEO files on this branch.
