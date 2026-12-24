# Spec: Add client links for LATAM and Avianca on pricing

> Issue: #71 — https://github.com/bedomax/bedomax.com/issues/71
> Type: feature
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

On `/services`, make the LATAM and Avianca names in the clients note into links to their official sites.

## 2. Problem / Goal

The pricing page names LATAM and Avianca as current clients, but those names are plain text. The owner asked to add client links.

## 3. Proposed Solution

Keep the existing clients sentence and turn LATAM and Avianca into external links:

- LATAM: https://www.latamairlines.com
- Avianca: https://www.avianca.com

Use the same underline style as About page links. Open in a new tab.

Farmers in Latin America stay unlinked because there is no single client URL.

## 4. Architecture Decisions

### AD-1: Link the names inside the existing sentence

- **Context**: The clients note already names LATAM and Avianca.
- **Decision**: Store markdown-style links in `trust.clients` and render them with a small linked-text helper, matching About.
- **Alternatives considered**: A separate row of client logos or a list of URLs under the sentence.
- **Consequences / trade-offs**: The sentence stays the same, and the names become clickable.

## 5. Scope

**In scope:**

- LATAM and Avianca links in English and Spanish

**Out of scope:**

- Client logos
- Links for unnamed agricultural clients
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Add LATAM and Avianca markdown links in `services.trust.clients` |
| 2 | `app/services/page.tsx` | Render those links in the clients paragraph |

## 7. SEO & Performance Impact

- External links only; no URL or metadata change

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm LATAM and Avianca are links to the official sites

## 9. Risks & Rollback

- Risks: the links wrap awkwardly on a phone
- Rollback: restore the plain-text client names
