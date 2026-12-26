# Spec: Make the services FAQ collapsible

> Issue: #84 — https://github.com/bedomax/bedomax.com/issues/84
> Type: feature
> Branch: `feat/84-make-the-services-faq-collapsible`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Turn the services FAQ into an accordion. Visitors see the five questions first and open only the answers they need. The copy, layout width, and FAQ structured data stay the same.

## 2. Problem / Goal

The FAQ on `/services` currently shows every question and answer at once. The owner asked to make that block desplegable so the page is shorter and each question can be opened on demand.

This keeps the FAQ useful for objection handling without making the bottom of the services page feel like a long wall of text.

## 3. Proposed Solution

- Replace the static FAQ list with native `<details>` / `<summary>` items.
- Keep the existing heading, question text, and answer text.
- Show a simple plus or chevron on the right of each question.
- Leave every item closed by default.
- Allow more than one answer to stay open.
- Keep answers in the HTML even when closed, so crawlers and generative engines can still read them.
- Keep the FAQPage JSON-LD unchanged.
- Match the current typography, colors, and max width.

## 4. Architecture Decisions

### AD-1: Use native details and summary

- **Context**: The FAQ is a server-rendered marketing page. The project already depends on Radix Accordion, but this block does not need client state.
- **Decision**: Use `<details>` and `<summary>` so the FAQ stays a server component and works without JavaScript.
- **Alternatives considered**: A client accordion with Radix.
- **Consequences / trade-offs**: Native disclosure is accessible by default. Styling the marker needs a small CSS reset for the default triangle.

### AD-2: Keep answers in the document when collapsed

- **Context**: The FAQ exists for visitors and for GEO. Hidden answers still need to be extractable.
- **Decision**: Collapse with `<details>` so the answer text remains in the HTML.
- **Alternatives considered**: Unmount answers until click.
- **Consequences / trade-offs**: Closed answers are not visible, but they stay available to search and language models.

## 5. Scope

**In scope:**

- Collapsible FAQ on `/services`
- Spanish and English
- Keyboard and mobile behavior

**Out of scope:**

- Changing FAQ copy
- Changing FAQ JSON-LD
- Adding FAQ blocks to other pages
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `app/services/page.tsx` | Render each FAQ item as a details/summary accordion |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- FAQPage JSON-LD stays the same
- Answers remain in the HTML
- No new client JavaScript
- No URL changes

## 8. Test Plan

- Open `/services` at desktop and mobile widths
- Confirm questions are visible and answers start closed
- Open and close each question with click and keyboard
- Confirm Spanish and English still show the same five items
- Confirm FAQ JSON-LD is still present

## 9. Risks & Rollback

- Risks: the default disclosure triangle can look out of place if it is not hidden
- Rollback: restore the static FAQ list
