# Spec: Tune blog typography for clearer titles and reading text

> Issue: #44 — https://github.com/bedomax/bedomax.com/issues/44
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Adjust blog typography so titles, meta, and reading text have a clearer hierarchy. Keep Montserrat, Lato, and Source Serif, and keep the blue brand background. The change applies to `/blog` and `/blog/[slug]` only.

## 2. Problem / Goal

Bedo likes how a reading-first blog handles type: a heavy sans title, quiet meta, and a serif body with comfortable line height. The current blog already uses that family split, but titles are tightly leaded, excerpts sit close to display size, and post meta is uppercase and tracked. Long posts feel denser than they need to.

Lead-generation impact: easier reading keeps people on the story and closer to the contact path.

## 3. Proposed Solution

Keep the existing font tokens:

- `font-heading` = Montserrat for titles
- `font-serif` = Source Serif 4 for excerpts and body
- `font-sans` = Lato for meta, nav, and labels

On the index:

- Keep the large “Las notas” / “The notes” title, with slightly more open leading
- Set the intro as reading serif, around 22–24px and line-height ~1.45
- Make post titles heavier and a bit larger, with leading around 1.08
- Set excerpts as reading serif with line-height ~1.45
- Leave year/month labels, search, and filters as they are

On the post:

- Put the title first in the visual hierarchy: larger Montserrat, leading around 1.02
- Set meta and byline in quieter serif/sans, sentence case
- Set the excerpt as reading serif, not a second display line
- Set body to about 20–21px with line-height ~1.6 and a measure near 40rem
- Keep h2/h3 in Montserrat

Do not copy the reference site’s gray background, vertical name, underlines-as-identity, hashtags, or webmentions.

## 4. Architecture Decisions

### AD-1: Keep the current font families

- **Context**: The site already loads Montserrat, Lato, and Source Serif 4.
- **Decision**: Change size, weight, leading, and measure. Do not add fonts.
- **Alternatives considered**: Switch titles to Inter; load a new grotesque.
- **Consequences / trade-offs**: The blog stays consistent with the rest of the site. The change is hierarchy, not a new brand face.

### AD-2: Blog-only type changes

- **Context**: Home, about, photography, and contact have their own Figma type.
- **Decision**: Edit `components/blog-content.tsx` and `app/blog/[slug]/page.tsx` only.
- **Alternatives considered**: Restyle every page.
- **Consequences / trade-offs**: Other pages keep their current look.

### AD-3: Reading measure on the post

- **Context**: The post body is `max-w-[820px]`, which is wide for long Spanish lines.
- **Decision**: Narrow the article text to about `max-w-[40rem]` and open the line height.
- **Alternatives considered**: Keep 820px.
- **Consequences / trade-offs**: Lines are shorter and easier to read. The page keeps the same outer padding.

## 5. Scope

**In scope:**

- Index and post typography
- English and Spanish
- Phone and desktop checks

**Out of scope:**

- New fonts
- Home, about, photography, contact restyles
- Copy changes
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/blog-content.tsx` | Open title/intro/excerpt leading; reading-size intro and excerpts |
| 2 | `app/blog/[slug]/page.tsx` | Larger title, quieter meta, reading excerpt and body |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none
- Core Web Vitals considerations: no new fonts or client JS
- URL / redirect changes: none

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/blog` ES/EN at 375 and desktop: title, intro, post title, excerpt readable
  - `/blog/i-like-to-write` ES/EN at 375 and desktop: title dominant, body comfortable, no nav overlap
  - Back link still opens `/blog`
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: larger titles wrap more on small screens; narrower measure changes the post silhouette
- Rollback strategy: revert the two blog type files
