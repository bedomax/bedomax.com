# Spec: Add more photos to the photography section

> Issue: #92 — https://github.com/bedomax/bedomax.com/issues/92
> Type: feature
> Branch: `feat/92-add-more-photos-to-the-photography-section`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Add 14 photographs from the owner to the photography gallery, with bilingual captions, gallery derivatives, and photo pages.

## 2. Problem / Goal

The owner sent more photographs and asked to add them to the photography section. The gallery currently ends at the Amazon boat photo.

## 3. Proposed Solution

- Copy each photo to `public/images/photo-<id>.jpg`.
- Generate a compressed gallery file at `public/images/gallery/photo-<id>.jpg`, longest side at most 1400px.
- Append the photos to `lib/photography.ts`.
- Add Spanish and English captions in `lib/messages.ts`.
- Use dates from the filenames or EXIF when they are present.
- Put the high camp photo in Mountains. Put the street, mural, market, and protest photos in Cities.
- Write captions from what the photograph shows. Do not invent personal stories the owner did not provide.

## 4. Architecture Decisions

### AD-1: Keep the existing gallery pipeline

- **Context**: The gallery already loads compressed files and opens originals on the photo page.
- **Decision**: Add the new photos with the same file names, fields, and bilingual message keys.
- **Alternatives considered**: A separate album or a new filter.
- **Consequences / trade-offs**: The new photos appear after the current set, and paging still loads six at a time.

## 5. Scope

**In scope:**

- The 14 shared photographs
- Captions, dates when known, gallery files, and photo pages

**Out of scope:**

- New filters
- Rewriting existing captions
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/images/photo-*.jpg`, `public/images/gallery/photo-*.jpg` | Add originals and gallery derivatives |
| 2 | `lib/photography.ts` | Append the 14 photo records |
| 3 | `lib/messages.ts` | Add Spanish and English captions |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Sitemap picks up the new `/photography/<id>` routes from the photo list
- Gallery uses compressed derivatives

## 8. Test Plan

- Open `/photography` and load more until the new photos appear
- Open one mountain photo and one city photo
- Switch to English and confirm the captions
- Confirm Mountains and Cities filters still work

## 9. Risks & Rollback

- Risks: a caption may need the owner’s own story later
- Rollback: remove the new photo records, captions, and image files
