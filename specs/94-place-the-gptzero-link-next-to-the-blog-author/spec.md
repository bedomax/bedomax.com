# Spec: Place the GPTZero link next to the blog author

> Issue: #94 — https://github.com/bedomax/bedomax.com/issues/94
> Type: fix
> Branch: `fix/94-place-the-gptzero-link-next-to-the-blog-author`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Move the GPTZero link so it sits beside the author name on blog posts.

## 2. Problem / Goal

The GPTZero link currently sits at the end of the article, above Like and Share. The owner asked to put it next to the author.

## 3. Proposed Solution

- Place the author line and the GPTZero link in one wrapping row under the date.
- Keep the same short GPTZero label and report URL.
- Remove the GPTZero link from the end of the post.
- On narrow screens, let the link wrap under the author if needed.

## 4. Architecture Decisions

### AD-1: Keep the existing short GPTZero link

- **Context**: The link was already restyled to match the blog.
- **Decision**: Move that same link beside the author.
- **Alternatives considered**: Put it on the date line, or keep it at the end.
- **Consequences / trade-offs**: The proof sits with the byline, before the article text.

## 5. Scope

**In scope:**

- GPTZero link position on blog posts

**Out of scope:**

- Changing the GPTZero URL or label
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/blog/[slug]/page.tsx` | Move the GPTZero link next to the author |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes

## 8. Test Plan

- Open `/blog/i-like-to-write` and confirm the GPTZero link is beside Por Bedo
- Click the link and confirm it opens the report
- Check English and a mobile width
- Confirm Like and Share remain at the end of the post

## 9. Risks & Rollback

- Risks: the author row may wrap on small screens
- Rollback: move the link back to the end of the post
