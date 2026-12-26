# Spec: Add the GPTZero human-written badge to blog posts

> Issue: #88 — https://github.com/bedomax/bedomax.com/issues/88
> Type: feature
> Branch: `feat/88-add-the-gptzero-human-written-badge-to-blog-posts`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Show the GPTZero badge on blog posts and link it to the shareable GPTZero report. Each post can carry its own report URL and badge image.

## 2. Problem / Goal

The owner scanned the published post with GPTZero, got a 100% human-written result, and asked to add that link on the blog. Every post should be able to show this proof.

A visible report link helps readers check that the article is presented as human-written.

## 3. Proposed Solution

- Save the provided GPTZero badge image under `public/images/gptzero/`.
- Add optional `gptzero` and `gptzeroImage` frontmatter fields.
- On the post page, if both fields exist, render the badge as a link to the GPTZero report.
- Open the report in a new tab.
- Add the fields to the published post `i-like-to-write`.
- Document the fields in the blog README so later posts can include their own scan.

## 4. Architecture Decisions

### AD-1: Store the GPTZero link on each post

- **Context**: A GPTZero report belongs to one scanned text. Reusing one report on every article would mislabel other posts.
- **Decision**: Read the URL and badge image from each post’s frontmatter, and render the badge only when both are present.
- **Alternatives considered**: Hardcode one GPTZero link on every post.
- **Consequences / trade-offs**: The published post shows the provided report. A later post needs its own scan before the badge appears.

## 5. Scope

**In scope:**

- GPTZero badge and link on blog posts
- Frontmatter support for later posts
- Spanish and English post pages

**Out of scope:**

- Scanning unpublished drafts
- Changing post copy
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/images/gptzero/i-like-to-write.png` | Add the provided badge image |
| 2 | `lib/blog.ts` | Read `gptzero` and `gptzeroImage` from frontmatter |
| 3 | `content/blog/2026/12/i-like-to-write.md` | Add the GPTZero URL and image path |
| 4 | `app/blog/[slug]/page.tsx` | Render the linked badge |
| 5 | `lib/messages.ts` | Add Spanish and English badge labels |
| 6 | `content/blog/README.md` | Document the new frontmatter fields |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- External link to GPTZero, `rel="noopener noreferrer"`
- Badge image is local and lazy-loaded
- No URL changes

## 8. Test Plan

- Open `/blog/i-like-to-write` in Spanish and English
- Confirm the badge is visible
- Click the badge and confirm it opens the GPTZero report
- Confirm the report is the human-written result for this post
- Check desktop and mobile

## 9. Risks & Rollback

- Risks: a post without frontmatter shows no badge
- Rollback: remove the badge markup and frontmatter fields
