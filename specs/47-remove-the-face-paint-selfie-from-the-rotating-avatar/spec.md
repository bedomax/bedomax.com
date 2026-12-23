# Spec: Remove the face-paint selfie from the rotating avatar

> Issue: #47 — https://github.com/bedomax/bedomax.com/issues/47
> Type: fix
> Branch: `feat/40-organize-blog-posts-by-year-and-month`
> Author: Grok · Date: 2026-12-23

## 1. Overview

Remove the face-paint selfie from the rotating avatar used on About and in the footer. The other selfies keep rotating.

## 2. Problem / Goal

The avatar cycles through several selfies, including `selfie-1.jpg`, a close-up with face paint. Bedo asked to remove that photo.

## 3. Proposed Solution

Remove `/images/selfie-1.jpg` from the `selfies` list in `components/selfie-avatar.tsx`. Leave the image file in `public/images/` unused. Keep the remaining five photos and the existing rotation timing.

## 4. Architecture Decisions

### AD-1: Remove from the rotation, keep the file

- **Context**: The photo is used only by `SelfieAvatar`.
- **Decision**: Drop it from the component list. Do not delete the file in this change.
- **Alternatives considered**: Delete the file; replace the avatar with a single photo.
- **Consequences / trade-offs**: The photo no longer appears on the site. The file can be restored later.

## 5. Scope

**In scope:**

- Stop showing `selfie-1.jpg` in the avatar
- Check About and the home footer

**Out of scope:**

- Changing the other selfies
- Deleting the image file
- Commit, push, or deploy

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/selfie-avatar.tsx` | Remove `/images/selfie-1.jpg` from `selfies` |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: none
- Core Web Vitals considerations: one fewer avatar image to load
- URL / redirect changes: none

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - `/about`: avatar rotates and never shows the face-paint selfie
  - `/`: footer avatar rotates and never shows that selfie
- Conversion tracking verification: none

## 9. Risks & Rollback

- Risks: the rotation has one fewer photo
- Rollback strategy: restore the path in the `selfies` list
