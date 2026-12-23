# Spec: Add a note that the blog may be for his children

> Issue: #51 — https://github.com/bedomax/bedomax.com/issues/51
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Add one closing line to the published post: the blog may one day be something his children read.

## 2. Problem / Goal

The post already says the blog is a record of ideas, projects, and adventures. The author asked to add that it may also serve so his children can read it someday.

## 3. Proposed Solution

Append the line to the last paragraph of `content/blog/2026/12/i-like-to-write.md`.

- Spanish: `Tal vez sirve para que mis hijos lean algún día.`
- English: `Maybe it will help my children read it someday.`

Keep the post URL at `/blog/i-like-to-write`.

## 4. Architecture Decisions

### AD-1: Keep the author's wording, with standard agreement

- **Context**: The request was `tal vez sirve para que mi hijos lea algún día`.
- **Decision**: Publish `mis hijos lean`, matching the rest of the post's Spanish.
- **Alternatives considered**: Copy the chat text exactly.
- **Consequences / trade-offs**: The meaning stays the same.

## 5. Scope

**In scope:**

- One sentence in EN and ES
- Browser check of the post

**Out of scope:**

- Changing the excerpt or title
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `content/blog/2026/12/i-like-to-write.md` | Add the closing sentence in both languages |

## 7. SEO & Performance Impact

- None. Excerpt and canonical stay the same.

## 8. Test Plan

- Open `/blog/i-like-to-write` in ES and EN and confirm the new last sentence.

## 9. Risks & Rollback

- Rollback: remove the sentence from the Markdown file.
