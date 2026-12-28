# Spec: Add climbing photos to the photography gallery

> Issue: #116 — https://github.com/bedomax/bedomax.com/issues/116
> Type: feature
> Branch: `feat/116-add-climbing-photos-to-the-photography-gallery`
> Author: Grok · Date: 2026-12-28

## 1. Overview

Add 10 climbing photographs from the owner to the photography gallery, with the bilingual captions he provided, gallery derivatives, and photo pages.

## 2. Problem / Goal

The owner sent climbing photographs and asked to add them to the photography section. He wrote a caption for each photo. The gallery currently ends at the street-circle protest photo.

These photographs show his climbing life in Ecuador, Chile, France, Italy, and the United States. They belong with the other mountain photographs already on the site.

## 3. Proposed Solution

- Copy each photo to `public/images/photo-<id>.jpg`.
- Generate a compressed gallery file at `public/images/gallery/photo-<id>.jpg`, longest side at most 1400px.
- Append the photos to `lib/photography.ts` in the order the owner sent them.
- Add Spanish and English captions in `lib/messages.ts`. Spanish captions are the cleaned versions of the owner's text. English captions are faithful translations.
- Put every photo in the Mountains category.
- Do not invent dates. The files have no capture date.

Photo records:

| Order | id | Spanish caption |
|---|---|---|
| 1 | `cojitambo-crack` | Escalada en El Cojitambo, Cuenca. Estuvimos escalando fisuras de una ruta nueva. |
| 2 | `kayla-cojitambo` | Kayla escalando por primera vez en El Cojitambo. Esta roca es muy especial para mí, y fue una alegría muy grande llevarla. |
| 3 | `canteras-climb` | Escalando en Las Canteras, la zona de escalada más cerca de la casa de mi mamá. Voy en bicicleta a esta roca. |
| 4 | `canteras-anchors` | En Las Canteras, renovando anclajes y dejando donaciones de equipo en la roca. |
| 5 | `kayla-multipitch` | Escalando con Kayla nuestro primer multilargo. Yo la aseguraba desde arriba. |
| 6 | `fontainebleau-boulder` | En Fontainebleau, la zona de boulder más conocida del mundo. No fui a la Torre Eiffel, pero sí fui a escalar a este pueblo francés. |
| 7 | `ohio-climb` | Escalando en Estados Unidos, en Ohio. Fui con un amigo mexicano desde Detroit. No hay montañas, pero hay riscos rocosos. |
| 8 | `sperlonga-cave` | Viajé a Italia para escalar en Sperlonga. Esa ruta fue mi proyecto: un 6a+ en una cueva cerca de la playa. |
| 9 | `torrecillas-climb` | Escalando en mi roca favorita en Chile. En Torrecillas están los mejores multilargos que he visto, y todos los años escalo en esta zona. |
| 10 | `rinconada-rappel` | En La Rinconada, Ecuador, rapelando después de terminar un multilargo. |

## 4. Architecture Decisions

### AD-1: Keep the existing gallery pipeline

- **Context**: The gallery already loads compressed files and opens originals on the photo page. Sitemap and static params come from `photos`.
- **Decision**: Add the new photos with the same file names, fields, and bilingual message keys.
- **Alternatives considered**: A climbing filter, or putting the photos in Murals and people because climbers appear in them.
- **Consequences / trade-offs**: The new photos appear after the current set. Mountains already holds other climbing places such as El Cojitambo and El Meteorito.

### AD-2: Use the owner's captions

- **Context**: The owner wrote each caption quickly and asked for the text to be cleaned up.
- **Decision**: Keep his meaning, fix spelling and punctuation, and translate the same caption into English.
- **Alternatives considered**: Write new captions from the photographs alone.
- **Consequences / trade-offs**: The captions stay personal. Places and names come only from what he wrote.

## 5. Scope

**In scope:**

- The 10 shared climbing photographs
- Captions, gallery files, and photo pages

**Out of scope:**

- New filters
- Rewriting existing captions
- Invented dates or stories
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `public/images/photo-*.jpg`, `public/images/gallery/photo-*.jpg` | Add originals and gallery derivatives |
| 2 | `lib/photography.ts` | Append the 10 photo records |
| 3 | `lib/messages.ts` | Add Spanish and English captions |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Sitemap picks up the new `/photography/<id>` routes from the photo list
- Each photo page uses the existing ImageObject and breadcrumb schema
- Gallery uses compressed derivatives

## 8. Test Plan

- Open `/photography` and load more until the new photos appear
- Open each new photo page and confirm the Spanish caption
- Switch to English and confirm the captions
- Confirm the Mountains filter includes the new photos
- Check desktop and a 390px phone width

## 9. Risks & Rollback

- Risks: a caption may still need a small wording change from the owner
- Rollback: remove the new photo records, captions, and image files
