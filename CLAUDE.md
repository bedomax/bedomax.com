# CLAUDE.md — Context for AI Agents

This file gives AI assistants the context needed to work on this project. Keep it updated when the vision or stack changes.

## What This Project Is

**bedomax.com** is the personal website of **Bedo Maximiliano Cáceres** — Forward Deployed Engineer, entrepreneur, and photographer.

The site has two goals:

1. **Capture clients**: showcase Bedo's work so potential clients reach out.
2. **Tell stories**: a personal blog about projects, technology, travel, and life.

The design and source code are open source. Personal photographs, writing, name, and likeness stay reserved. See `README.md` and `LICENSE`.

## About Bedo (Owner Profile)

- **Name**: Bedo Maximiliano Cáceres
- **Role**: Forward Deployed Engineer — builds apps and platforms
- **Links**:
  - GitHub: https://github.com/bedomax
  - LinkedIn: https://www.linkedin.com/in/bedomax/
  - Email: i@bedomax.com
  - Identity and contact constants: `lib/site.ts`

## Site Vision

- **Minimalist design**: clean typography, generous whitespace, few colors, no visual noise. Content first.
- **Bilingual**: English and Spanish. Spanish is the default. Locale lives in the `locale` cookie. Do not add `/es` routes.
- **Client-oriented**: clear contact path, services, and projects as proof of capability.

### Core Sections

| Section | Purpose |
|---|---|
| Home | Who Bedo is, what he builds, CTA to contact |
| About | Profile and experience |
| Services | Advisory and pricing |
| Projects | Selected projects |
| Photography | Gallery: mountains, climbing, cities, people |
| Blog | Stories in Markdown |
| Contact | Calendly, WhatsApp, email, and form |

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript 5**
- **Tailwind CSS 4**
- **Blog**: Markdown in `content/blog/YYYY/MM/`
- **Deploy**: Vercel

## Project Structure

```
app/                 App Router pages and API routes
components/          header, footer, hero, gallery, forms
lib/site.ts          identity, contact, social links
lib/messages.ts      English and Spanish UI copy
lib/photography.ts   gallery catalog
content/blog/        Markdown posts in YYYY/MM/
public/              static assets
```

## Commands

```bash
npm run dev
npm run build
npx tsc --noEmit
```

`npm run lint` is interactive. Use `npx tsc --noEmit` for type-check.

## Conventions for AI Agents

- Keep the design minimalist.
- All user-facing copy must exist in both English and Spanish.
- Put identity and links in `lib/site.ts`. Put interface copy in `lib/messages.ts`.
- Blog posts live in `content/blog/YYYY/MM/*.md`. The year and month folders must match the post date. The filename is the `/blog/[slug]` URL.
- Preserve SEO setup: metadata, sitemap, robots, Open Graph.
- Prefer server components and SSG.
- The shared footer is rendered from the root layout and has a 3 rem top margin.
