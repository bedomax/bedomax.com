# Spec: Update remaining photography captions with personal stories

> Issue: #102 — https://github.com/bedomax/bedomax.com/issues/102
> Type: fix
> Branch: `fix/102-update-remaining-photography-captions-with-personal`
> Author: Grok · Date: 2026-12-26

## 1. Overview

Replace the remaining descriptive photography captions with the owner's personal stories.

## 2. Problem / Goal

The owner sent stories for eleven photos whose current captions only describe the picture. The new text should tell where the photo was taken and what was happening.

## 3. Proposed Solution

Keep existing date prefixes. Update Spanish and English titles, English fallback titles, and short SEO titles.

| Photo | Spanish title | English title |
|---|---|---|
| `cloud-camp` | Campo base del Chimborazo, aquí se duerme antes de hacer cumbre. | Chimborazo base camp, where we sleep before going for the summit. |
| `mural-scaffold` | Estaba caminando por el museo de cielo abierto y conversé con los artistas de este mural, estuve compartiendo un poco con ellos. | I was walking through the open-air museum and talked with the artists of this mural. I spent a little time with them. |
| `october-protest` | Crisis social en Ecuador. Me gusta hacer fotos y fui a la protesta para capturar momentos. Este es un poco llamativo. | Social crisis in Ecuador. I like taking photos, so I went to the protest to capture moments. This one stands out a bit. |
| `tractor-protest` | Estaba hospedado en el centro de Múnich y en la calle había una protesta de agricultores alemanes, protestando por los costos de producción, que son más elevados en Europa. | I was staying in downtown Munich, and on the street there was a protest by German farmers over production costs, which are higher in Europe. |
| `courthouse-protest` | Estaba en Filadelfia regresando de un paseo en bicicleta y miré esta protesta referida a los ataques de Gaza. Fue la primera vez que vi una protesta en Estados Unidos. | I was in Philadelphia, coming back from a bike ride, and I saw this protest about the attacks on Gaza. It was the first time I saw a protest in the United States. |
| `roots-mural` | Mi mural favorito en Quito, una representación de las mujeres del Ecuador de diferentes nacionalidades indígenas. | My favorite mural in Quito, a representation of Ecuadorian women from different Indigenous nationalities. |
| `ortegay-mural` | En Detroit hay muchos huertos. Uno de los primeros fue Ortega, un mural que me hizo entender el origen de todo. | Detroit has many gardens. One of the first was Ortega, a mural that helped me understand the origin of everything. |
| `toucan-mural` | Mono González, uno de mis pintores favoritos de Chile, tiene un estilo muy único. | Mono González, one of my favorite painters from Chile, has a very unique style. |
| `dancing-mural` | Pedaleando por Philly, viendo más murales. | Riding through Philly, looking at more murals. |
| `hug-mural` | Más pedaleo en Philly. Arte que representa a los afroamericanos, algo que representa mucho a Filadelfia. | More riding in Philly. Art that represents African Americans, something that says a lot about Philadelphia. |
| `street-circle` | Mi primera protesta que capturé en foto. Tiene muchos años esta foto. Era al frente de la embajada china, en contra de la minería. | The first protest I captured in a photo. This picture is many years old. It was in front of the Chinese embassy, against mining. |

Leave photos, dates, categories, and alt text unchanged.

## 4. Architecture Decisions

### AD-1: Keep dates and replace only the story

- **Context**: The gallery already prefixes captions with the photo date when one exists.
- **Decision**: Replace title text and keep date rendering as it is.
- **Alternatives considered**: Put dates inside the new caption text.
- **Consequences / trade-offs**: Dated photos still start with the date.

### AD-2: Correct spelling and grammar while keeping the owner's voice

- **Context**: The requested text includes typos such as `aqui`, `converse`, `cpaturar`, `bicileta`, `e,bajada`, and `Cicleando`.
- **Decision**: Publish readable Spanish captions that keep the same stories.
- **Alternatives considered**: Keep every original spelling exactly as written.
- **Consequences / trade-offs**: Captions stay in the owner's first-person voice.

## 5. Scope

**In scope:**

- The eleven captions listed above, in Spanish and English
- Matching SEO titles

**Out of scope:**

- Other photo captions
- Changing photo files or categories
- Commit, push, or deploy unless asked

## 6. Implementation Plan

| Step | File(s) | Change |
|---|---|---|
| 1 | `lib/messages.ts` | Update EN and ES title and seoTitle for the eleven photos |
| 2 | `lib/photography.ts` | Update the English fallback titles |

Data model changes / migrations: none.

## 7. SEO & Performance Impact

- Photo page descriptions will use the new captions
- No URL changes

## 8. Test Plan

- Open `/photography` in Spanish and confirm the eleven new captions
- Open a sample of the photo pages and confirm the same captions
- Switch to English and confirm the translated captions
- Confirm existing dates still appear before the text

## 9. Risks & Rollback

- Risks: longer captions wrap onto more lines in the gallery
- Rollback: restore the previous titles for these eleven photos
