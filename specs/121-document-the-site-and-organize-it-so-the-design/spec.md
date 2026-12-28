# Spec: Document the site and organize it so the design can be reused

> Issue: #121 — https://github.com/bedomax/bedomax.com/issues/121
> Type: feature
> Branch: `feat/121-document-the-site-and-organize-it-so-the-design`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Rewrite the README so the current site is documented accurately, and organize identity, contact, and social data so another person can reuse the design without hunting through pages.

## 2. Problem / Goal

The README still describes an older site: Next.js 15, pnpm, Poppins, old colors, and a private license. The live site is Next.js 14, bilingual, and built around a blue personal-site design.

Identity is also scattered. Calendly, email, WhatsApp, the handle, and social URLs are copied across the footer, header, contact page, layout, and messages. A reuse guide cannot point to one place.

The owner wants the design to be open source so other people can use it. Personal photographs, blog writing, name, and likeness stay with Bedo.

## 3. Proposed Solution

- Make `lib/site.ts` the single source for identity, contact, handle, and social URLs.
- Point pages and components at those constants. Keep the rendered site the same.
- Rewrite `README.md` with setup, architecture, design tokens, content locations, and a reuse guide.
- Update `PROJECT_STRUCTURE.md` and `CLAUDE.md` to match the current site.
- Add `LICENSE`: MIT for the source code and design system. Personal photos, writing, name, and likeness stay reserved.
- Add `.env.example` and allow it through `.gitignore`.

## 4. Architecture Decisions

### AD-1: One identity module

- **Context**: Contact and social values are duplicated in many files.
- **Decision**: Export identity, contact, and social constants from `lib/site.ts`. Pages and components import them.
- **Alternatives considered**: Leave the duplicates and only document them in the README.
- **Consequences / trade-offs**: A fork changes one file for name, links, and contact. Copy in `lib/messages.ts` still needs a rewrite because it is personal writing.

### AD-2: Split the license

- **Context**: The owner wants the design reusable. The photos, stories, and name are personal.
- **Decision**: MIT covers source code and the design system. A notice reserves personal content.
- **Alternatives considered**: MIT for the whole repository, or keep the project private.
- **Consequences / trade-offs**: Other people can reuse the layout and tokens. They replace Bedo's photos, posts, and identity.

### AD-3: Document the current architecture in the README

- **Context**: `README.md` and `PROJECT_STRUCTURE.md` describe an older project.
- **Decision**: Rewrite both around the current folders, tokens, i18n cookie, and content files.
- **Alternatives considered**: Add a short reuse note and leave the old README.
- **Consequences / trade-offs**: The README becomes the public map of the site.

## 5. Scope

**In scope:**

- README rewrite
- Identity centralization in `lib/site.ts`
- License, `.env.example`, structure docs

**Out of scope:**

- Visual redesign
- Rewriting personal copy, captions, or blog posts
- New routes or locale URLs

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/site.ts` | Add identity, contact, handle, and social constants |
| 2 | Pages and components that hardcode those values | Import from `lib/site.ts` |
| 3 | `README.md`, `PROJECT_STRUCTURE.md`, `CLAUDE.md` | Document the current site and reuse path |
| 4 | `LICENSE`, `.env.example`, `.gitignore`, `package.json` | Open the code and design, keep personal content reserved |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No route, metadata, or URL changes. Structured data keeps the same values, read from `lib/site.ts`.
- No new client JavaScript beyond existing components reading constants.

## 8. Test Plan

- `npx tsc --noEmit`
- Open home, contact, a blog post, and photography. Confirm handle, footer links, Calendly, email, and WhatsApp still match the live site.
- Confirm the README names the current stack, pages, tokens, and reuse steps.

## 9. Risks & Rollback

- Risks: a missed hardcoded link, or a constant wired to the wrong URL
- Rollback: revert the branch
