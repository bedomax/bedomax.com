# Spec: Restore the language switch underline width

> Issue: #97 — https://github.com/bedomax/bedomax.com/issues/97
> Type: fix
> Branch: `fix/97-restore-the-language-switch-underline-width`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Restore the EN/ES underline so it matches the language label again. The selected line is currently much wider than EN or ES.

## 2. Problem / Goal

The owner reported that the language underline is wider.

Issue #87 gave the language buttons a 44px minimum tap area with `min-w-11`. The underline still uses `w-full`, so it stretches to the button width. Measured on `/contact`, each button is 44px wide, EN/ES labels are 17–19px wide, and the selected line is 44px wide.

The language control appears in the header on every page, including the mobile menu.

## 3. Proposed Solution

- Keep the 44px minimum tap area on each language button.
- Wrap the label and underline in an inner group that sizes to the text.
- Keep the underline `w-full` inside that group, so the line matches EN or ES again.
- Apply the same structure everywhere `LanguageSwitch` is used.

## 4. Architecture Decisions

### AD-1: Separate the tap area from the underline width

- **Context**: The button needs to stay easy to tap. The underline should still follow the label.
- **Decision**: Keep `min-w-11` on the button and size the underline to an inner text wrapper.
- **Alternatives considered**: Remove `min-w-11`, or give the underline a fixed pixel width.
- **Consequences / trade-offs**: The hit area stays large, and the yellow line returns to the label width.

## 5. Scope

**In scope:**

- Language switch underline width in the header and mobile menu

**Out of scope:**

- Changing locale behavior
- Other tap-target changes
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `components/header.tsx` | Size the language underline to the label, keep the 44px button |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes
- CSS-only visual change

## 8. Test Plan

- Open `/contact` and confirm the ES underline matches the ES label
- Switch to EN and confirm the EN underline matches the EN label
- Check a mobile width and the open mobile menu
- Confirm each language button is still at least 44px
- Confirm switching language still works

## 9. Risks & Rollback

- Risks: the inner wrapper could shift the right alignment of EN/ES
- Rollback: restore the previous language button markup
