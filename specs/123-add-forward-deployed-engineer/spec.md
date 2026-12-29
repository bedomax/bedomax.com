# Spec: Add Forward Deployed Engineer to the site identity

> Issue: #123 — https://github.com/bedomax/bedomax.com/issues/123
> Type: feature
> Branch: `feat/123-add-forward-deployed-engineer`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Show **Forward Deployed Engineer** as Bedo's current professional title on the personal site, in the same identity surfaces that already name the role: home hero, current-work intro, structured data, and crawler copy.

## 2. Problem / Goal

The home hero currently reads `AI SOFTWARE DEVELOPER · PRODUCT DESIGNER · ENTREPRENEUR` (Spanish keeps the first two titles in English). The “En qué ando” intro, Person JSON-LD, and `llms.txt` still say software engineer / ingeniero de software.

The owner asked to include **Forward Deployed Engineer**. Visitors, search engines, and LLM crawlers should see that title without hunting through the About story.

Lead-generation impact: a clearer current role next to the advisory offer, so a founder landing on the home page can match the title to the work of sitting with a team and turning an AI prototype into a real product.

## 3. Proposed Solution

Keep the English job title in both locales, the same way the Spanish hero already keeps `PRODUCT DESIGNER`.

Home hero eyebrow:

- English: `FORWARD DEPLOYED ENGINEER · PRODUCT DESIGNER · ENTREPRENEUR`
- Spanish: `FORWARD DEPLOYED ENGINEER · PRODUCT DESIGNER · EMPRENDEDOR`

This replaces `AI SOFTWARE DEVELOPER` so the line stays three roles and still fits the current tracking. The hero subtitle already says Bedo builds software and AI products.

Home current-work intro:

- English: `I'm a Forward Deployed Engineer and AI product advisor. ...`
- Spanish: `Soy Forward Deployed Engineer y asesor de productos con IA. ...`

Keep the rest of those sentences unchanged.

Structured data and crawlers:

- Person `jobTitle`: `Forward Deployed Engineer y asesor de productos con IA`
- Person description opens with `Forward Deployed Engineer con más de 20 años...`
- Add keyword `forward deployed engineer`
- `llms.txt` summary opens with the same title
- Default Open Graph image alt uses `Forward Deployed Engineer`

Agent docs (`CLAUDE.md`, `CURSOR.md`) name the current role so later copy work stays consistent.

## 4. Architecture Decisions

### AD-1: Keep the English title in Spanish

- **Context**: The Spanish hero already uses English titles (`AI SOFTWARE DEVELOPER`, `PRODUCT DESIGNER`). There is no short, widely used Spanish equivalent that visitors would search for.
- **Decision**: Write `Forward Deployed Engineer` in both languages.
- **Alternatives considered**: Translate to `ingeniero de despliegue en cliente` or `ingeniero desplegado`.
- **Consequences / trade-offs**: The title stays searchable and matches how the role is named in the industry. The Spanish page mixes one English title into otherwise Spanish sentences, which the hero already does.

### AD-2: Replace the generic developer title on identity surfaces

- **Context**: Adding a fourth hero role would lengthen a tracked uppercase line that already wraps on small screens.
- **Decision**: Put Forward Deployed Engineer first on the hero, and use it in the current-work intro, JSON-LD, and `llms.txt`. Leave historical About copy (`desarrollador de software`, Lexgo, agency years) unchanged.
- **Alternatives considered**: Add the title as a fourth hero item; keep “software engineer” beside the new title in the intro.
- **Consequences / trade-offs**: The current identity is specific. The About story still records earlier roles.

## 5. Scope

**In scope:**

- Home hero eyebrow in English and Spanish
- Home “What I'm up to” / “En qué ando” intro
- Person JSON-LD `jobTitle` and description
- Metadata keywords
- Default Open Graph image alt
- `public/llms.txt`
- `CLAUDE.md` and `CURSOR.md` role lines

**Out of scope:**

- Rewriting the About story or services “why with me” copy
- Changing LinkedIn or the CV PDF
- New pages, layout, or visual design
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update hero eyebrow and now intro in English and Spanish |
| 2 | `app/layout.tsx` | Update `jobTitle`, person description, and keywords |
| 3 | `lib/site.ts` | Update default Open Graph image alt |
| 4 | `public/llms.txt` | Open the summary with the new title |
| 5 | `CLAUDE.md`, `CURSOR.md` | Update the owner role line |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Meta tags / structured data changes: Person `jobTitle` and description, one keyword, Open Graph image alt, `llms.txt`.
- Core Web Vitals considerations: copy-only; no layout or asset changes. Confirm the longer hero eyebrow still wraps cleanly on a 375px viewport.
- URL / redirect changes: none.

## 8. Test Plan

- Automated tests: `npx tsc --noEmit`
- Manual verification:
  - Open `/` in Spanish and confirm the hero eyebrow and “En qué ando” intro
  - Switch to English and confirm the matching copy
  - Check the hero at 375px, 768px, and 1440px so the eyebrow wraps without colliding with the title or divider
  - Confirm `/llms.txt` and the Person JSON-LD on the home page
- Conversion tracking verification: none; CTAs stay the same

## 9. Risks & Rollback

- Risks: the longer hero title may wrap onto an extra line on small phones
- Rollback: restore the previous identity strings
