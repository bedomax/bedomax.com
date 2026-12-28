# Spec: Update the After AI chapter on the About page

> Issue: #112 — https://github.com/bedomax/bedomax.com/issues/112
> Type: feature
> Branch: `feat/112-update-the-after-ai-chapter-on-the-about-page`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Replace the About page "Después de la IA" / "After AI" chapter with the owner's updated story, in Spanish and English.

## 2. Problem / Goal

The owner asked to change the About copy. The current chapter starts with the 2024 AI experiments, then jumps to marriage and the birth of his son. The new text adds the programmer depression, the search for how colleagues were working, and a revised personal-change sentence.

## 3. Proposed Solution

- Keep the chapter title and date range.
- Replace the Spanish paragraphs with the owner's text, split into the same paragraph breaks he provided.
- Update the English chapter to match.
- Leave the other About chapters, milestones, and layout unchanged.

Spanish paragraphs:

1. En 2024 empecé a probar qué se podía hacer con inteligencia artificial y en 2025 cambió por completo mi forma de trabajar.
2. Antes caí en una depresión de programador, estaba a punto de dejar de programar, preocupado por mi futuro y cómo podía adaptarme. Fue fuerte ya que tenía visto casarme y tener una familia.
3. Investigué y empecé a ver cómo estaban trabajando otros colegas, y así empecé a explotar mis habilidades de product designer y la experiencia de emprender.
4. Coincidió también con cambios grandes en lo personal: llegó esa etapa y nació mi hijo. Aprovechar mejor el tiempo dejó de ser opcional, tanto para estar con mi familia como para seguir creciendo profesionalmente.
5. Hoy el trabajo ya no es solo programar. Es entender bien el problema, hablar con los usuarios, prototipar, probar rápido y salir al mercado en menos tiempo. Combino distintos modelos de IA, herramientas de diseño y agentes especializados, partiendo siempre por investigación, entrevistas y pruebas.
6. Igual, construir más rápido no significa construir mejor. La IA sigue necesitando buen contexto, instrucciones claras y criterio técnico para que el código sea mantenible y seguro. Arquitectura, prompting, seguridad y revisión de código siguen siendo clave. También aprendí que hacer el producto es solo la mitad: saber explicarlo, venderlo y entender el mercado pesa igual.
7. En esta etapa estoy desarrollando un producto de IA para agricultura junto a socios e inversión de Guatemala. Es volver a un sector donde ya emprendí, pero con herramientas y procesos completamente distintos. Después de más de 20 años haciendo software, estoy aprendiendo a hacerlo de nuevo, con el mismo objetivo: crear tecnología que mejore la vida de las personas.

## 4. Architecture Decisions

### AD-1: Keep the copy in `lib/messages.ts`

- **Context**: About page text already lives in the bilingual messages object.
- **Decision**: Update only the After AI chapter paragraphs in English and Spanish.
- **Alternatives considered**: Move the chapter into a Markdown file.
- **Consequences / trade-offs**: The page layout stays the same. Both locales stay in one place.

## 5. Scope

**In scope:**

- About chapter "Después de la IA" / "After AI"
- Matching English translation

**Out of scope:**

- Other About chapters, milestones, and CTAs
- Layout or styling changes
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Replace the After AI paragraphs in English and Spanish |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- About metadata stays the same
- Visible page copy changes
- No URL changes

## 8. Test Plan

- Open `/about` in Spanish and English
- Confirm the new paragraphs appear in the After AI chapter
- Confirm the other chapters are unchanged
- Check desktop and a 390px mobile viewport

## 9. Risks & Rollback

- Risks: a long chapter could make the page feel heavier
- Rollback: restore the previous After AI paragraphs
