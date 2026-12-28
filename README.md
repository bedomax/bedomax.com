# bedomax.com

Personal site of [Bedo Maximiliano Cáceres](https://www.bedomax.com). The live site is bilingual, with Spanish as the default experience.

The **design and source code are open source**. You can reuse the layout, tokens, and components for your own site. Bedo's photographs, blog writing, name, likeness, and personal copy stay reserved. See [License](#license).

## Reuse the design

1. Fork or copy this repository.
2. Replace identity and links in [`lib/site.ts`](./lib/site.ts): name, handle, email, phone, Calendly, WhatsApp, and social URLs.
3. Rewrite the bilingual copy in [`lib/messages.ts`](./lib/messages.ts).
4. Replace photographs in `public/images/` and the gallery catalog in [`lib/photography.ts`](./lib/photography.ts).
5. Replace blog posts in `content/blog/YYYY/MM/`.
6. Change colors in [`app/globals.css`](./app/globals.css) if you want a different palette. Keep the token names so components stay intact.
7. Replace logos, selfies, and the Open Graph image in `public/`.
8. Update `public/llms.txt` and the structured data copy in `app/layout.tsx`.

The visual system lives in components and CSS tokens. Personal content lives in `lib/site.ts`, `lib/messages.ts`, `lib/photography.ts`, `content/blog/`, and `public/`.

## Stack

- Next.js 14 App Router, React 18, TypeScript 5
- Tailwind CSS 4
- File-based blog: Markdown in `content/blog/`, parsed with gray-matter and remark
- Locale cookie `locale=en|es`. Spanish is the default. There are no `/es` routes.
- Deployed on Vercel, with Vercel Analytics

## Architecture

```
app/                 Routes and page metadata
  layout.tsx         Fonts, JSON-LD, locale provider, shared footer
  page.tsx           Home
  about/             About
  services/          Advisory and pricing
  projects/          Projects
  photography/       Gallery and photo pages
  blog/              Blog index, posts, RSS
  contact/           Contact page and form
  api/               Contact and blog likes
components/          Header, footer, hero, gallery, forms
lib/site.ts          Identity, contact, social links, site URL
lib/messages.ts      All UI copy in English and Spanish
lib/photography.ts   Gallery catalog and filters
lib/blog.ts          Markdown post loading
lib/locale.ts        Cookie locale: en only if the cookie is en, otherwise es
lib/seo.ts           Open Graph and structured data helpers
content/blog/        Posts in YYYY/MM/
public/              Images, icons, llms.txt, Open Graph image
app/globals.css      Design tokens and base styles
```

Pages are server components where possible. Interactive pieces such as the header, gallery, and contact form are client components.

## Design tokens

Defined in `app/globals.css`:

| Token | Value | Use |
|---|---|---|
| `--brand-500` | `#1847BF` | Page background |
| `--brand-700` | `#194094` | Footer bar |
| `--brand-900` | `#1A3375` | Darker blue |
| `--brand-accent` | `#FFD458` | Logo, active nav, underlines |
| `--brand-navy` | `#162343` | Button text on the accent |

Fonts:

- Lato: UI and body
- Montserrat: interior headings
- Inter Black: home title
- Source Serif 4: reading text

The shared footer is rendered from the root layout, with a 3 rem top margin.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home, hero, advisory, current work |
| `/about` | Story and experience |
| `/services` | Advisory offers and pricing |
| `/projects` | Selected projects |
| `/photography` | Gallery with filters: all, mountains, climbing, cities, people |
| `/photography/[slug]` | One photograph |
| `/blog` | Timeline of posts |
| `/blog/[slug]` | One post, with like and share |
| `/contact` | Calendly, WhatsApp, email, and form |
| `/feed.xml` | RSS |
| `/llms.txt` | Short site summary for language models |

## Content

### Blog

A post is one Markdown file:

```bash
mkdir -p content/blog/2026/12
touch content/blog/2026/12/my-new-post.md
```

The year and month folders must match the post date. The filename is the URL: `/blog/my-new-post`. See [`content/blog/README.md`](./content/blog/README.md) for frontmatter, including Spanish title, excerpt, and body.

### Photography

Each photo needs:

- `public/images/photo-<id>.jpg`
- a compressed gallery copy at `public/images/gallery/photo-<id>.jpg`, longest side at most 1400px
- an entry in `lib/photography.ts` with `id`, `src`, size, category, and English caption
- Spanish caption and label in `lib/messages.ts`

Categories: `mountains`, `climbing`, `cities`, `people`.

### Copy and identity

- Identity and links: `lib/site.ts`
- Interface copy: `lib/messages.ts`
- Default language: Spanish, unless the `locale` cookie is `en`

## Setup

```bash
git clone https://github.com/bedomax/bedomax.com.git
cd bedomax.com
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
npx tsc --noEmit
```

`NEXT_PUBLIC_SITE_URL` sets the canonical site URL. The contact form posts to Sendm8 using the email in `lib/site.ts`.

## Deploy

Vercel deploys `main` automatically. Any host that can run Next.js can serve the site.

## License

Source code and the design system are under the [MIT License](./LICENSE).

The following stay reserved to Bedo Maximiliano Cáceres and are not granted by that license:

- Photographs and selfies
- Blog posts and personal stories
- Name, likeness, handle, and logos
- Personal copy that identifies this site as Bedo's

If you reuse the design, replace that personal content with your own.

## Author

**Bedo Maximiliano Cáceres**

- Site: [bedomax.com](https://www.bedomax.com)
- GitHub: [@bedomax](https://github.com/bedomax)
- Email: i@bedomax.com
