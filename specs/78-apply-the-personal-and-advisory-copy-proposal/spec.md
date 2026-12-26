# Spec: Apply the personal and advisory copy proposal

> Issue: #78 — https://github.com/bedomax/bedomax.com/issues/78
> Type: feature
> Branch: `feat/78-apply-the-personal-and-advisory-copy-proposal`
> Author: Grok · Date: 2026-12-25

## 1. Overview

Apply the proposed copy and page structure so bedomax.com stays a personal site and also makes the AI advisory offer easy to understand and book.

## 2. Problem / Goal

The current home page presents Bedo, but it does not explain the advisory or offer a direct booking path. Services leads with prices. Contact does not offer Calendly. The site still opens in English by default.

## 3. Proposed Solution

Follow the proposal at the shared page:

- Default to Spanish when no locale cookie is set. Keep the ES/EN switch.
- Home: keep "Soy Bedo", replace the subtitle, add a Calendly primary button, secondary links to blog and services, an advisory block, and a short "En qué ando" block linking projects, blog, photography, and the latest post.
- Services: new title and explanatory sections before the existing four plans. First conversation and one-hour session book on Calendly. Monthly and custom plans stay on WhatsApp.
- About: keep the story and add a closing advisory paragraph with a Calendly button.
- Contact: title "Conversemos", new intro, Calendly button, and the updated location line.
- Keep Blog and Photography in the main menu.
- Keep WhatsApp for monthly work, custom quotes, and quick messages.

Calendly URL: `https://calendly.com/bedomax`

## 4. Architecture Decisions

### AD-1: Default locale is Spanish unless the visitor chose English

- **Context**: The proposal asks for Spanish by default and a working ES/EN switch.
- **Decision**: `getLocale()` returns `en` only when the locale cookie is `en`. Otherwise it returns `es`.
- **Alternatives considered**: Detect the browser language.
- **Consequences / trade-offs**: First visits open in Spanish. A previous English choice still wins.

### AD-2: Keep the current visual system

- **Context**: The site is minimalist, with the home mountain background and yellow CTAs.
- **Decision**: Add the new home blocks below the existing hero. Use the same yellow square buttons as Services.
- **Alternatives considered**: Rebuild home as a long marketing page.
- **Consequences / trade-offs**: The personal first screen stays, and the advisory path appears on scroll.

### AD-3: Calendly for short sessions, WhatsApp for longer work

- **Context**: The proposal keeps WhatsApp for monthly support, custom projects, and quick messages.
- **Decision**: Point 30-minute and 1-hour CTAs to Calendly. Leave monthly and custom CTAs on WhatsApp.
- **Alternatives considered**: Send every CTA to Calendly.
- **Consequences / trade-offs**: Short sessions can be booked directly. Longer work still starts as a conversation.

## 5. Scope

**In scope:**

- Spanish default locale
- Home, services, about close, and contact copy and CTAs
- English versions of the new copy

**Out of scope:**

- Rewriting the About story
- Changing prices
- Removing WhatsApp
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/locale.ts` | Default to Spanish |
| 2 | `lib/messages.ts` | Add the new EN/ES copy |
| 3 | `app/page.tsx`, `components/hero.tsx` | Home blocks and CTAs |
| 4 | `app/services/page.tsx` | Advisory sections and Calendly CTAs |
| 5 | `app/about/page.tsx` | Closing paragraph and Calendly button |
| 6 | `app/contact/page.tsx` | Conversemos copy, Calendly, location |

## 7. SEO & Performance Impact

- Update home, services, and contact titles and descriptions to match the new offer
- Calendly links open in a new tab
- Home becomes a scrolling page

## 8. Test Plan

- `npx tsc --noEmit`
- Open `/`, `/services`, `/about`, and `/contact` in Spanish and English
- Check desktop and phone
- Confirm Calendly, WhatsApp, blog, services, projects, and photography links
- Confirm a first visit with no locale cookie opens in Spanish, and EN still switches the site

## 9. Risks & Rollback

- Risks: the longer home page changes the first-screen layout; Spanish default surprises visitors who expected English
- Rollback: restore the previous copy, locale default, and page structure
