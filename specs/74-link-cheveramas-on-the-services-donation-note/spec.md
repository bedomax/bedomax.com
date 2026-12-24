# Spec: Link Cheveramas on the services donation note

> Issue: #74 — https://github.com/bedomax/bedomax.com/issues/74
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-24

## 1. Overview

Correct the services donation note from Cheveramos to Cheveramas and link the name to `https://www.instagram.com/cheveramas/`.

## 2. Problem / Goal

The donation note used the typed spelling "Cheveramos" and left the project name unlinked. The owner confirmed the name is Cheveramas and gave the Instagram URL already used on About.

## 3. Proposed Solution

Update the support copy in English and Spanish.

Spanish: "O si deseas invitarme un café o una donación para mi proyecto social Cheveramas, dejo mi cuenta PayPal: paypal.me/bedomaxweb :)"

English: "Or if you want to buy me a coffee or donate to my social project Cheveramas, here is my PayPal: paypal.me/bedomaxweb :)"

Link Cheveramas to `https://www.instagram.com/cheveramas/` and keep the PayPal link.

## 4. Architecture Decisions

### AD-1: Reuse the About Instagram URL

- **Context**: About already links Cheveramas to `https://www.instagram.com/cheveramas/`.
- **Decision**: Use the same URL on the services donation note.
- **Alternatives considered**: Leave the name unlinked.
- **Consequences / trade-offs**: Both pages point to the same project account.

## 5. Scope

**In scope:**

- Spelling correction
- Cheveramas Instagram link in English and Spanish

**Out of scope:**

- Changing the PayPal URL or other services copy
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Correct `services.support` and add the Cheveramas link |

## 7. SEO & Performance Impact

- External Instagram link only

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/services` in ES and EN on phone and desktop
- Confirm Cheveramas is spelled correctly and links to Instagram
- Confirm the PayPal link still works

## 9. Risks & Rollback

- Risks: the extra link wraps on a phone
- Rollback: restore the previous support strings
