# Spec: Add top margin to the shared footer

> Issue: #120 — https://github.com/bedomax/bedomax.com/issues/120
> Type: fix
> Branch: `fix/120-add-top-margin-to-the-shared-footer`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Add a 3 rem top margin to the shared footer so the darker social bar is no longer flush against the page content.

## 2. Problem / Goal

The owner shared a screenshot of a blog post. The like and share row sits directly on the footer, with no gap.

The footer is rendered once in the root layout, so the missing space appears on every page.

## 3. Proposed Solution

- Add `mt-12` to the footer in `components/footer.tsx`. In Tailwind, `mt-12` is 3 rem.
- Paint the root layout shell with `bg-brand-500` so the 3 rem gap uses the same page blue as the rest of the site. The body background is white, and a margin would otherwise show a white stripe between the page and the footer.
- Keep the rest of the footer unchanged.

## 4. Architecture Decisions

### AD-1: Put the margin on the shared footer

- **Context**: The footer is rendered from the root layout on every page.
- **Decision**: Add the top margin on the footer element itself.
- **Alternatives considered**: Add bottom padding to every page, or add the margin only on blog posts.
- **Consequences / trade-offs**: One class fixes every page. Short pages keep the footer at the bottom, with the extra gap above it. The layout shell uses the page blue so that gap stays continuous with the content.

### AD-2: Keep the gap the same blue as the page

- **Context**: `body` uses a white background. A transparent top margin on the footer would show that white between the blue page and the darker footer.
- **Decision**: Set `bg-brand-500` on the root layout shell.
- **Alternatives considered**: Change the body background, or use padding on the footer instead of margin.
- **Consequences / trade-offs**: The requested 3 rem margin stays, and the space matches the existing page color.

## 5. Scope

**In scope:**

- 3 rem top margin on the shared footer
- Page-blue background on the layout shell so the gap does not show the white body

**Out of scope:**

- Footer content or social links
- Page-specific spacing changes

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/footer.tsx` | Add `mt-12` to the footer |
| 2 | `app/layout.tsx` | Add `bg-brand-500` to the root layout shell |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No metadata or route changes

## 8. Test Plan

- Open a blog post and confirm a 3 rem gap between the like/share row and the footer
- Check the same gap on home, photography, and a short page such as 404
- Check desktop and a 390px phone width

## 9. Risks & Rollback

- Risks: a page that already had extra bottom space may look more open
- Rollback: remove `mt-12` from the footer and `bg-brand-500` from the layout shell
