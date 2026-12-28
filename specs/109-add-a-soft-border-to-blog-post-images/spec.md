# Spec: Add a soft border to blog post images

> Issue: #109 — https://github.com/bedomax/bedomax.com/issues/109
> Type: feature
> Branch: `feat/109-add-a-soft-border-to-blog-post-images`
> Author: Grok · Date: 2026-12-27

## 1. Overview

Give blog post images a soft, subtle border so they read as a distinct block on the blue page. The SaaS post illustration is the current example.

## 2. Problem / Goal

The owner asked for a soft border on the images. The illustration on `/blog/are-saas-going-to-die` is nearly the same blue as the page, and the image currently has no edge. A light border makes the picture easier to see without changing the minimal layout.

## 3. Proposed Solution

- Keep blog image size and placement unchanged.
- Add a thin, low-contrast white border to images inside the article body.
- Apply the style in the shared article image rules so future post images get the same treatment.
- Leave photography, hero, and other site images unchanged.

## 4. Architecture Decisions

### AD-1: Style article images in the shared blog post rules

- **Context**: Article images are rendered from Markdown and styled with `[&_img]` on the post page.
- **Decision**: Add `border border-white/25` to those image rules.
- **Alternatives considered**: Edit each Markdown file, or add a border to every image on the site.
- **Consequences / trade-offs**: One rule covers current and future blog images. Other sections stay as they are.

## 5. Scope

**In scope:**

- Images inside blog post article bodies

**Out of scope:**

- Photography gallery images
- Hero, advisory, and avatar images
- Changing image files
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/blog/[slug]/page.tsx` | Add a soft border to article images |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL, metadata, or image file changes
- CSS-only visual change

## 8. Test Plan

- Open `/blog/are-saas-going-to-die` in Spanish and English
- Confirm the illustration has a soft light border
- Check desktop and a 390px mobile viewport
- Confirm the rest of the post layout is unchanged

## 9. Risks & Rollback

- Risks: a stronger border could compete with the illustration
- Rollback: restore the previous article image classes
