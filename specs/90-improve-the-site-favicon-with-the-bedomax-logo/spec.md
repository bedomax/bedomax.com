# Spec: Improve the site favicon with the Bedomax logo

> Issue: #90 — https://github.com/bedomax/bedomax.com/issues/90
> Type: fix
> Branch: `fix/90-improve-the-site-favicon-with-the-bedomax-logo`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Add a favicon set built from the Bedomax logo mark. The site already references these files, but they are missing and return 404.

## 2. Problem / Goal

`app/layout.tsx` and `app/manifest.ts` point to `/favicon.ico`, `/icon.svg`, `/apple-icon.png`, `/icon-192x192.png`, and `/icon-512x512.png`. None of those files exist in `public/`, so the browser tab has no Bedomax mark.

The site logo is the yellow parallelogram in `public/images/logo-icon.svg`, on the brand blue `#1847BF`.

## 3. Proposed Solution

- Draw the same yellow mark on a square brand-blue background.
- Save:
  - `public/icon.svg`
  - `public/favicon.ico` with 16, 32, and 48 px
  - `public/apple-icon.png` at 180 px
  - `public/icon-192x192.png`
  - `public/icon-512x512.png`
- Keep the existing icon links in layout and the manifest.

## 4. Architecture Decisions

### AD-1: Use the existing logo mark

- **Context**: The header already uses the yellow parallelogram as the Bedomax logo.
- **Decision**: Reuse that mark, centered, with padding so it stays readable at 16 px.
- **Alternatives considered**: Use the selfie, the wordmark `@bedomax`, or a generic Next.js icon.
- **Consequences / trade-offs**: The tab icon matches the site logo.

## 5. Scope

**In scope:**

- Favicon, SVG icon, Apple touch icon, and PWA icons

**Out of scope:**

- Header logo changes
- Open Graph image
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/icon.svg` | Add the square SVG favicon |
| 2 | `public/favicon.ico` | Add the multi-size ICO |
| 3 | `public/apple-icon.png`, `public/icon-192x192.png`, `public/icon-512x512.png` | Add the PNG icons |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Browser and search results can show the site icon
- Icon files are small static assets

## 8. Test Plan

- Request each icon URL and confirm HTTP 200
- Open `/icon.svg` and `/favicon.ico` and confirm the yellow mark on blue
- Confirm the homepage still links to those icons

## 9. Risks & Rollback

- Risks: a cached missing favicon may linger until refresh
- Rollback: delete the new icon files
