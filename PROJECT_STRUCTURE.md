# Project structure

This is the current map of bedomax.com. The README covers setup, reuse, and license.

## Folders

```
app/
  layout.tsx              Fonts, metadata, JSON-LD, locale, shared footer
  page.tsx                Home
  about/page.tsx          About
  services/page.tsx       Advisory and pricing
  projects/page.tsx       Projects
  photography/page.tsx    Gallery
  photography/[slug]/     One photograph
  blog/page.tsx           Blog index
  blog/[slug]/page.tsx    One post
  contact/page.tsx        Contact
  api/contact/route.ts    Contact form
  api/blog/likes/route.ts Blog likes
  feed.xml/route.ts       RSS
  sitemap.ts              Sitemap
  robots.ts               robots.txt
  manifest.ts             PWA manifest
  globals.css             Design tokens
  fonts/                  Source Serif 4 files

components/
  header.tsx              Navigation and language switch
  footer.tsx              Shared social footer
  hero.tsx                Home hero
  photography-content.tsx Gallery
  photo-lightbox.tsx      Photo viewer
  blog-content.tsx        Blog index
  blog-actions.tsx        Like and share
  contact-form.tsx        Contact form
  locale-provider.tsx     Client locale from the cookie
  selfie-avatar.tsx       Rotating footer portrait

lib/
  site.ts                 Identity, contact, social links
  messages.ts             English and Spanish UI copy
  photography.ts          Photo catalog and filters
  blog.ts                 Markdown loading
  locale.ts               locale cookie
  seo.ts                  Metadata helpers
  blog-likes.ts           Like counts

content/blog/YYYY/MM/     Markdown posts
public/images/            Site images and photo originals
public/images/gallery/    Compressed gallery images
specs/                    Issue specs
```

## Where to change things

| Change | File |
|---|---|
| Name, email, social links, Calendly, WhatsApp | `lib/site.ts` |
| Buttons, headings, page copy | `lib/messages.ts` |
| Colors and fonts | `app/globals.css`, `app/layout.tsx` |
| A new blog post | `content/blog/YYYY/MM/<slug>.md` |
| A new photograph | `public/images/`, `lib/photography.ts`, `lib/messages.ts` |
| Navigation labels | `lib/messages.ts` `nav` |

## Naming

- Components and utilities: `kebab-case.tsx` / `kebab-case.ts`
- React components: `PascalCase`
- Blog files: `kebab-case.md`, unique across every year and month folder

## Commands

```bash
npm run dev
npm run build
npm run start
npx tsc --noEmit
```
