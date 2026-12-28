# Spec: Give blog post quotes reduced opacity

> Issue: #110 — https://github.com/bedomax/bedomax.com/issues/110
> Type: feature
> Branch: `feat/110-give-blog-post-quotes-reduced-opacity`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Give blog post blockquotes reduced text opacity so a citation reads as distinct from the article body. The Ashton Kutcher quote on `/blog/are-saas-going-to-die` is the current example.

## 2. Problem / Goal

The owner asked for quotes with opacity. Article blockquotes currently use the same full-white text as the body, so the citation does not sit back from the surrounding paragraphs. Lowering the quote text opacity keeps the yellow bar and makes the quote feel secondary.

## 3. Proposed Solution

- Keep blockquote size, spacing, and the yellow left bar unchanged.
- Set quote text to `text-white/80`, the same secondary white used elsewhere on the site.
- Apply the style in the shared article blockquote rules so future post quotes get the same treatment.
- Leave the yellow bar at full opacity.

## 4. Architecture Decisions

### AD-1: Color the quote text, not the whole blockquote

- **Context**: Blockquotes are styled with `[&_blockquote]` on the post page. The yellow bar is part of the same element.
- **Decision**: Add `[&_blockquote]:text-white/80` so only the text is softened.
- **Alternatives considered**: `opacity-80` on the whole blockquote, which would also fade the yellow bar.
- **Consequences / trade-offs**: The citation is quieter while the accent bar stays clear. Contrast stays close to other `text-white/80` copy on the blue page.

## 5. Scope

**In scope:**

- Blockquotes inside blog post article bodies

**Out of scope:**

- Body paragraphs, headings, and captions
- Photography, about-page quotes, and other site text
- Changing quote content
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/blog/[slug]/page.tsx` | Set article blockquote text to `text-white/80` |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL, metadata, or content changes
- CSS-only visual change

## 8. Test Plan

- Open `/blog/are-saas-going-to-die` in Spanish and English
- Confirm the quote text is softer than the body and the yellow bar stays full strength
- Check desktop and a 390px mobile viewport
- Confirm the rest of the post layout is unchanged

## 9. Risks & Rollback

- Risks: too much opacity reduction could hurt readability
- Rollback: restore the previous blockquote classes
