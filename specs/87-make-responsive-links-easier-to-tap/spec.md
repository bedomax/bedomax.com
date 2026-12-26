# Spec: Make responsive links easier to tap

> Issue: #87 — https://github.com/bedomax/bedomax.com/issues/87
> Type: fix
> Branch: `fix/87-make-responsive-links-easier-to-tap`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Keep the current hrefs and make the responsive link hit areas large enough to tap. The home hero text links, footer social links, and mobile menu links are the main problem.

## 2. Problem / Goal

The owner asked to review the hrefs because tapping links on responsive is difficult. The destinations are correct:

- Home hero: Calendly, `/blog`, `/services`
- Advisory: `/services`, Calendly
- Nav: `/`, `/about`, `/services`, `/projects`, `/photography`, `/blog`, `/contact`

The failure is the tap area, not the URL. On a 768px home page, `Leer el blog` is 76×44 and `Ver servicios` is 86×44, sitting 12px apart. Footer links are about 16px tall, and `X` is about 8px wide. Mobile menu items are 36px tall, and blog category links are 24px tall.

Larger hit areas should make the lead and navigation paths usable on a phone or tablet.

## 3. Proposed Solution

- Keep every existing href.
- Give text links a minimum 44px height and extra horizontal padding.
- On small screens, make the hero secondary links full-width tap rows, with the underline staying on the label.
- Increase spacing between the hero links.
- Give footer social links, including `X`, a 44px minimum tap area.
- Give mobile menu links, blog category links, language buttons, and the logo link a 44px minimum tap area.
- Apply the same footer tap area on the other page footers.

## 4. Architecture Decisions

### AD-1: Fix hit areas, not destinations

- **Context**: The href audit found the expected URLs. The owner cannot reliably tap the links.
- **Decision**: Enlarge tap targets and spacing. Leave hrefs unchanged.
- **Alternatives considered**: Rewrite links as buttons, or change the hero CTA layout completely.
- **Consequences / trade-offs**: The visual labels stay the same. Some rows become a bit taller on mobile.

## 5. Scope

**In scope:**

- Home hero and advisory links
- Home “En qué ando” links
- Header mobile menu, language switch, and logo
- Footer and page social links
- About contact link

**Out of scope:**

- Changing href destinations
- Redesigning the hero
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/hero.tsx` | Larger hero link tap areas and spacing |
| 2 | `app/page.tsx` | Larger advisory and now-section link tap areas |
| 3 | `components/header.tsx` | Larger mobile menu, language, and logo tap areas |
| 4 | `components/footer.tsx` and page footers | Larger social link tap areas |
| 5 | `app/about/page.tsx` | Larger contact link tap area |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes
- CSS-only interaction change

## 8. Test Plan

- Open `/` at 390px and 768px
- Confirm hero links are at least 44px tall and easier to tap
- Tap `/blog` and `/services` from the hero
- Open the mobile menu and tap a nav link
- Confirm footer social links are at least 44px tall
- Confirm hrefs are unchanged
- Check desktop still looks aligned

## 9. Risks & Rollback

- Risks: larger tap areas can add vertical space in the footer and mobile menu
- Rollback: restore the previous link classes
