# Spec: Make the blog GPTZero badge smaller and match the site design

> Issue: #91 — https://github.com/bedomax/bedomax.com/issues/91
> Type: fix
> Branch: `fix/91-make-the-blog-gptzero-badge-smaller-and-match-the-site-design`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the large black GPTZero image on blog posts with a compact text link that matches the blog’s like and share controls.

## 2. Problem / Goal

The current badge is the full GPTZero result card. It is large, black, and visually separate from the blue blog page. The owner asked for a smaller badge customized to the site design.

## 3. Proposed Solution

Show a short text link under the article:

- Spanish: `100% escrito por una persona · GPTZero ↗`
- English: `100% human-written · GPTZero ↗`

Style it like `Me gusta` and `Compartir`: bold sans text and a yellow underline. Keep the GPTZero report URL. The badge appears when the post has a `gptzero` link.

## 4. Architecture Decisions

### AD-1: Use a text badge instead of the GPTZero screenshot

- **Context**: The screenshot brings GPTZero’s black card into a minimal blue page.
- **Decision**: Render a site-styled text link and keep the report URL.
- **Alternatives considered**: Scale the screenshot down, or crop it.
- **Consequences / trade-offs**: The post no longer shows the full GPTZero card. Readers can still open the report.

## 5. Scope

**In scope:**

- Smaller on-brand GPTZero link on blog posts
- Spanish and English labels

**Out of scope:**

- Changing the GPTZero report URL
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add the short Spanish and English badge labels |
| 2 | `app/blog/[slug]/page.tsx` | Replace the image with the text link |
| 3 | `content/blog/README.md` | Note that `gptzero` is enough to show the badge |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Removes the large badge image from the post page
- External link stays `rel="noopener noreferrer"`

## 8. Test Plan

- Open `/blog/i-like-to-write` in Spanish and English
- Confirm the badge is a small text link with the yellow underline
- Click it and confirm it opens the GPTZero report
- Check desktop and mobile

## 9. Risks & Rollback

- Risks: the full GPTZero card is no longer visible on the post
- Rollback: restore the image badge
