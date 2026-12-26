# Spec: Update the home now intro with the advisory copy

> Issue: #89 — https://github.com/bedomax/bedomax.com/issues/89
> Type: feature
> Branch: `feat/89-update-the-home-now-intro-with-the-advisory-copy`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the home “What I’m up to” intro with the owner’s new copy about advisory work for clients in Latin America and Spain, managed through Bedomax SpA.

## 2. Problem / Goal

The current intro says Bedo works on Lexgo and Agrapp and invoices through Bedomax SpA. The owner wants the intro to say he advises clients and manages that work through his Chilean company.

## 3. Proposed Solution

Update `hero.nowIntro` in `lib/messages.ts` for Spanish and English.

Spanish, with the grammar slip `todo los gestiono` corrected to `todo lo gestiono`, and `Bedomax SpA` kept as on the rest of the site:

> Soy ingeniero de software y asesor de productos con IA. Hago asesorías para diferentes clientes de Latinoamérica y España desde Ecuador y Chile, todo lo gestiono con mi empresa chilena Bedomax SpA.

English:

> I'm a software engineer and AI product advisor. I advise different clients in Latin America and Spain from Ecuador and Chile, and I manage all of that through my Chilean company Bedomax SpA.

Lexgo and Agrapp stay in the projects line under the intro.

## 4. Architecture Decisions

### AD-1: Change only the home intro

- **Context**: The pasted paragraph matches the home “En qué ando” intro.
- **Decision**: Update that paragraph in both languages.
- **Alternatives considered**: Also rewrite About, Services, and `llms.txt`.
- **Consequences / trade-offs**: Other pages keep their current wording unless the owner asks to change them.

## 5. Scope

**In scope:**

- Home intro in Spanish and English

**Out of scope:**

- About, services, contact, and `llms.txt`
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace `hero.nowIntro` in English and Spanish |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- No URL or metadata changes

## 8. Test Plan

- Open `/` in Spanish and confirm the new intro
- Switch to English and confirm the matching intro
- Confirm the projects line still lists Lexgo, Agrocertiva, and Agrapp

## 9. Risks & Rollback

- Risks: none beyond copy
- Rollback: restore the previous `nowIntro` strings
