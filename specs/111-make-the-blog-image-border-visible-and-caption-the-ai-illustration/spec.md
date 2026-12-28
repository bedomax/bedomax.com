# Spec: Make the blog image border visible and caption the AI illustration

> Issue: #111 — https://github.com/bedomax/bedomax.com/issues/111
> Type: feature
> Branch: `feat/111-make-the-blog-image-border-visible-and-caption-the-ai-illustration`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Make the SaaS post illustration border visible and add a caption that the image was generated with AI.

## 2. Problem / Goal

The owner looked at `/blog/are-saas-going-to-die` and still could not see a border on the illustration. The picture is almost the same blue as the page, so a very faint edge disappears. They also asked for a legend on the photo: "imagen generada con AI".

## 3. Proposed Solution

- Strengthen the shared article image border from `border-white/25` to `border-white/50` so the edge reads on the blue page while staying light.
- Wrap the SaaS illustration in a `figure` with a `figcaption`.
- Spanish caption: `Imagen generada con AI`
- English caption: `Image generated with AI`
- Keep the existing caption styles, and set caption text to `text-white/80`.

## 4. Architecture Decisions

### AD-1: Keep one shared image border, make it stronger

- **Context**: Article images already use `[&_img]:border [&_img]:border-white/25`.
- **Decision**: Change the border color to `border-white/50`.
- **Alternatives considered**: A 2px border, or a dark border.
- **Consequences / trade-offs**: The edge becomes visible without adding a heavy frame.

### AD-2: Caption the illustration in Markdown

- **Context**: The post already renders Markdown images, and the article styles already include `figcaption`.
- **Decision**: Replace the Markdown image with a `figure` / `figcaption` pair in both language bodies.
- **Alternatives considered**: Hardcode the caption in the page component.
- **Consequences / trade-offs**: The caption stays with the post content and can differ by language.

## 5. Scope

**In scope:**

- Visible border on blog article images
- AI caption on the SaaS post illustration in English and Spanish

**Out of scope:**

- Photography gallery images
- Changing the illustration file
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/blog/[slug]/page.tsx` | Strengthen the image border and caption color |
| 2 | `content/blog/2026/12/are-saas-going-to-die.md` | Add bilingual figure captions |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Image `alt` text stays in place
- Caption is visible text under the image
- No URL changes

## 8. Test Plan

- Open `/blog/are-saas-going-to-die` in Spanish and English
- Confirm the illustration border is visible
- Confirm the caption text in each language
- Check desktop and a 390px mobile viewport

## 9. Risks & Rollback

- Risks: a stronger border could feel heavier than the original request
- Rollback: restore `border-white/25` and the plain Markdown images
