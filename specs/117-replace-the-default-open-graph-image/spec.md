# Spec: Replace the default Open Graph image

> Issue: #117 — https://github.com/bedomax/bedomax.com/issues/117
> Type: feature
> Branch: `feat/116-add-climbing-photos-to-the-photography-gallery`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Replace the default Open Graph and Twitter image with the new personal brand banner. Shared links then show the current “Soy Bedo” mountain card instead of the old “I'm Bedo” graphic.

## 2. Problem / Goal

The owner sent a new Open Graph photo and asked to add it and include it in the pull request. The site still uses `/og-image.png`, a 1200×630 blue card from an earlier version of the homepage.

Link previews are part of how clients and readers first see the site. The preview image should match the current homepage.

## 3. Proposed Solution

- Convert the provided banner to PNG and replace `public/og-image.png`.
- Keep the public URL `/og-image.png` so layout metadata, `socialMetadata()`, and blog fallbacks stay unchanged.
- Update `DEFAULT_OG_IMAGE` in `lib/site.ts` with the new width, height, and alt text.
- Use the file at its native size, 1024×576. Do not crop the designed banner to force 1200×630.

## 4. Architecture Decisions

### AD-1: Keep the existing Open Graph URL

- **Context**: Layout, SEO helpers, and blog posts already point at `/og-image.png`.
- **Decision**: Replace the file in place and update only the declared dimensions and alt text.
- **Alternatives considered**: A new filename such as `/og-image.jpg`, or a Next.js `opengraph-image` file.
- **Consequences / trade-offs**: Existing metadata keeps working. Social networks may cache the old image until they recrawl.

### AD-2: Keep the banner’s native size

- **Context**: The provided file is 1024×576. The previous card was 1200×630.
- **Decision**: Publish the banner at 1024×576 and declare those dimensions.
- **Alternatives considered**: Upscale to 1200×630, or crop to that ratio.
- **Consequences / trade-offs**: The designed composition stays intact. The image is slightly smaller than the common 1200×630 recommendation, and still large enough for `summary_large_image`.

## 5. Scope

**In scope:**

- The new default Open Graph / Twitter image
- Updated width, height, and alt text

**Out of scope:**

- Per-page Open Graph images that already use a post or photo
- Homepage visual changes
- Social cache invalidation

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/og-image.png` | Replace with the new banner |
| 2 | `lib/site.ts` | Update `DEFAULT_OG_IMAGE` width, height, and alt |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Default `og:image` and `twitter:image` continue to use `/og-image.png`
- Declared `og:image:width` and `og:image:height` match the new file
- Blog posts without their own image keep using this fallback

## 8. Test Plan

- Open `/og-image.png` and confirm the new banner
- Check homepage HTML for `og:image`, width, and height
- Check a page that uses `socialMetadata()` and a blog post without its own image
- Confirm photo pages still use the photograph as `og:image`

## 9. Risks & Rollback

- Risks: social networks may keep showing the previous image until they refresh
- Rollback: restore the previous `public/og-image.png` and `DEFAULT_OG_IMAGE` values
