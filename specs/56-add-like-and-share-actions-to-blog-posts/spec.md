# Spec: Add like and share actions to blog posts

> Issue: #56 — https://github.com/bedomax/bedomax.com/issues/56
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Add Like and Share actions to the blog post page. Like records a count for that post. Share uses the device share sheet or copies the post URL.

## 2. Problem / Goal

A reader can finish a post and leave. There is no quiet way to say they liked it or to send the URL to someone else.

## 3. Proposed Solution

After the article body, show two text actions:

- **Me gusta** / **Like**, with the current count. One like per browser, stored in `localStorage`. The count is saved by `POST /api/blog/likes`.
- **Compartir** / **Share**. Use `navigator.share` when available; otherwise copy the URL and show a short confirmation.

Only published slugs are accepted. The controls stay in the existing type and yellow underline style.

## 4. Architecture Decisions

### AD-1: File-backed like counts

- **Context**: The site has no database. Contact already uses a route handler.
- **Decision**: Store counts in `data/blog-likes.json` through a small API. Ignore that file in git.
- **Alternatives considered**: Count only in `localStorage`; add a hosted database.
- **Consequences / trade-offs**: Local and a persistent Node server keep counts. A read-only host keeps the in-memory count for that process only.

### AD-2: One like per browser

- **Context**: There is no login.
- **Decision**: Remember the like in `localStorage` and allow removing it.
- **Alternatives considered**: Unlimited likes.
- **Consequences / trade-offs**: The count is a light signal, not a secured vote.

## 5. Scope

**In scope:**

- Like and Share on `/blog/[slug]`
- English and Spanish
- API for like counts

**Out of scope:**

- Comments
- Social network share buttons
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/blog-likes.ts`, `app/api/blog/likes/route.ts` | Read and update like counts |
| 2 | `components/blog-actions.tsx` | Like and Share controls |
| 3 | `app/blog/[slug]/page.tsx`, `lib/messages.ts` | Place the actions and add copy |
| 4 | `.gitignore` | Ignore the likes file |

## 7. SEO & Performance Impact

- The post page stays statically generated. Like counts load on the client.
- No URL changes.

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/blog/i-like-to-write` in ES and EN
- Like once, reload, confirm the liked state and count remain
- Share copies or opens the share sheet
- Unlike returns the count

## 9. Risks & Rollback

- Risks: counts reset if the host cannot write the likes file
- Rollback: remove the actions and API route
